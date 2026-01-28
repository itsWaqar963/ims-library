import { useMemo, useRef, useState } from "react";
import { auth, uploadPdf, saveLibraryItem } from "../firebase";

export default function UploadPanel() {
  const [file, setFile] = useState(null);

  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState(""); // "success" | "error" | ""

  const inputRef = useRef(null);

  const fileLabel = useMemo(() => {
    if (!file) return "No PDF selected";
    return `${file.name} • ${(file.size / 1024 / 1024).toFixed(2)} MB`;
  }, [file]);

  const resetStatus = () => {
    setStatus("");
    setStatusType("");
    setProgress(0);
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] || null;

    // Reset old messages when selecting a new file
    resetStatus();

    if (!selected) {
      setFile(null);
      return;
    }

    // Guard: only accept PDFs (extra safety beyond accept=".pdf")
    if (selected.type !== "application/pdf") {
      alert("Please select a PDF file only.");
      e.target.value = "";
      setFile(null);
      return;
    }

    // Guard: file size limit
    const maxMB = 20;
    if (selected.size > maxMB * 1024 * 1024) {
      alert(`File too large. Please upload PDFs under ${maxMB}MB.`);
      e.target.value = "";
      setFile(null);
      return;
    }

    setFile(selected);
  };

  const handleUploadClick = async () => {
    if (!file || isUploading) return;

    setIsUploading(true);
    resetStatus();

    try {
      // 1) Upload to Storage
      const result = await uploadPdf(file, setProgress);

      // 2) Save metadata to Firestore
      const currentUser = auth.currentUser;
      await saveLibraryItem({
        title: file.name.replace(/\.pdf$/i, ""),
        fileName: file.name,
        storagePath: result.fullPath,
        downloadURL: result.downloadURL,
        uploadedBy: currentUser
          ? {
              uid: currentUser.uid,
              name: currentUser.displayName || "",
              email: currentUser.email || "",
            }
          : null,
      });

      setStatusType("success");
      setStatus("Upload Successful! ✅ Your PDF is now in the IMS Library vault.");

      // Reset input so user can re-upload the same file name if needed
      if (inputRef.current) inputRef.current.value = "";
      setFile(null);

      console.log("Uploaded PDF:", result);
      console.log("Download URL:", result.downloadURL);
    } catch (error) {
      console.error("Upload failed:", error);
      setStatusType("error");
      setStatus(`Upload failed ❌ (${error.code || error.message})`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Upload a PDF</h2>
          <p className="mt-1 text-sm text-gray-600">
            Add books, research papers, or community articles to the IMS Digital
            Library.
          </p>

          {/* Row: input + button */}
          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Select PDF
              </label>

              <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                disabled={isUploading}
                className="mt-2 block w-full cursor-pointer rounded-lg border bg-white text-sm
                           file:mr-4 file:rounded-md file:border-0 file:bg-gray-900 file:px-4 file:py-2
                           file:text-sm file:font-medium file:text-white hover:file:bg-gray-800
                           disabled:opacity-60"
              />

              <p className="mt-2 text-xs text-gray-500">{fileLabel}</p>
            </div>

            <button
              type="button"
              onClick={handleUploadClick}
              disabled={!file || isUploading}
              className="w-full rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white
                         hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {isUploading ? "Uploading..." : "Upload"}
            </button>
          </div>

          {/* Progress */}
          {isUploading && (
            <div className="mt-4 rounded-lg border bg-gray-50 p-4">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Uploading…</span>
                <span>{progress}%</span>
              </div>

              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full bg-gray-900 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Status */}
          {status && (
            <div
              className={`mt-4 rounded-lg border p-3 text-sm ${
                statusType === "success"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {status}
            </div>
          )}

          <div className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
            Tip: Only PDF files are supported for now.
          </div>
        </div>
      </div>
    </section>
  );
}
