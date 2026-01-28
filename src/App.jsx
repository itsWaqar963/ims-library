import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { auth, signInWithGoogle, logout,listenToLibraryItems,fetchLibraryItems  } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import UploadPanel from "./components/UploadPanel";
import LibraryList from "./components/LibraryList";



export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [libraryItems, setLibraryItems] = useState([]);
  const [isLoadingLibrary, setIsLoadingLibrary] = useState(true);

  const filteredItems = libraryItems.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;

    const title = (item.title || "").toLowerCase();
    const fileName = (item.fileName || "").toLowerCase();
    const author = (item.author || "").toLowerCase();
    const topics = Array.isArray(item.topics) ? item.topics.join(" ").toLowerCase() : "";

    return (
      title.includes(q) ||
      fileName.includes(q) ||
      author.includes(q) ||
      topics.includes(q)
    );
  });

  useEffect(() => {
  const run = async () => {
    try {
      setIsLoadingLibrary(true);
      const items = await fetchLibraryItems();
      setLibraryItems(items);
    } catch (err) {
      console.error("Failed to fetch library items:", err);
    } finally {
      setIsLoadingLibrary(false);
    }
  };

  run();
}, []);



useEffect(() => {
  const unsubscribe = listenToLibraryItems(setLibraryItems);
  return () => unsubscribe();
}, []);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    if (isAuthLoading) return; // prevents multiple popups
    setIsAuthLoading(true);

    try {
      await signInWithGoogle();
    } catch (error) {
      // Ignore when user closes popup or a previous popup was cancelled
      if (
        error?.code !== "auth/popup-closed-by-user" &&
        error?.code !== "auth/cancelled-popup-request"
      ) {
        console.error("❌ Login failed:", error);
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("❌ Logout failed:", error);
    }
  };

  return (
  <div className="min-h-screen bg-gray-50">
    <Navbar user={user} onLogin={handleLogin} onLogout={handleLogout} isAuthLoading={isAuthLoading} />

    <main className="pb-12">
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <UploadPanel />
      <LibraryList items={filteredItems} isLoading={isLoadingLibrary} />
    </main>
  </div>
);

}
