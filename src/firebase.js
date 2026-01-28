import { initializeApp } from "firebase/app";


import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";

import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  getDocs,
} from "firebase/firestore";



// Your web app's Firebase configuration (from env)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const safeFileName = (name) => name.replace(/[^\w.-]+/g, "_");


// Export Firebase services you’ll use across the app
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);



const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user; // return user so UI can use it
  } catch (error) {
    console.error("Google Sign-In Error:", error);
    throw error;
  }
};
export const logout = async () => {
  await signOut(auth);
};

export const uploadPdf = (file, onProgress) => {
  if (!file) throw new Error("No file provided");

  // Keep uploads organized
  const safeName = safeFileName(file.name);
  const fileRef = ref(storage, `uploads/pdfs/${Date.now()}_${safeName}`);

  return new Promise((resolve, reject) => {
    const task = uploadBytesResumable(fileRef, file);

    task.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;

        if (typeof onProgress === "function") {
          onProgress(Math.round(progress));
        }
      },
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(task.snapshot.ref);
        resolve({
          downloadURL,
          fullPath: task.snapshot.ref.fullPath,
          name: task.snapshot.ref.name,
        });
      }
    );
  });
};

export const saveLibraryItem = async ({
  title,
  type,
  topics,
  author,
  fileName,
  storagePath,
  downloadURL,
  uploadedBy,
}) => {
  const docRef = await addDoc(collection(db, "libraryItems"), {
    title: title || fileName,
    type: type || "PDF",
    topics: topics || [],
    author: author || "",
    fileName,
    storagePath,
    downloadURL,
    uploadedBy: uploadedBy || null,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};


export const listenToLibraryItems = (callback) => {
  const q = query(collection(db, "libraryItems"), orderBy("createdAt", "desc"));

  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(items);
  });
};

export const fetchLibraryItems = async () => {
  const q = query(collection(db, "libraryItems"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};





export default app;
