import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, getDocs, query, where, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔐 REAL Firebase config (NOT placeholders)
const firebaseConfig = {
 apiKey: "AIzaSyAfNkK9cv0qRec1jzPb0_t63XTRkdog9V8",
  authDomain: "nyumba-essence-7189e.firebaseapp.com",
  projectId: "nyumba-essence-7189e",
  storageBucket: "nyumba-essence-7189e.firebasestorage.app",
  messagingSenderId: "404625311600",
  appId: "1:404625311600:web:b3b2f26a7cd0cca0c8f1b5",
  measurementId: "G-CH5SR43EKK"
};

// Init
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export async function getUserRole(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data().role : null;
}