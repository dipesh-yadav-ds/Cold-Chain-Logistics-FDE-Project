// Firebase connection for the FDE Cold Chain dispatch console.
// These keys identify the Firebase project; they are public by design.
// Access is protected by Firebase Authentication and Firestore security rules.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, setDoc, updateDoc, getDoc, getDocs, collection, query, orderBy, limit, onSnapshot, writeBatch } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAliRk4yJqDsmA3O5_8UZ_DIXqcp6dsoOs",
  authDomain: "fde-coldchain.firebaseapp.com",
  projectId: "fde-coldchain",
  storageBucket: "fde-coldchain.firebasestorage.app",
  messagingSenderId: "120312134963",
  appId: "1:120312134963:web:352350a320df029703d246"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, updateProfile, doc, setDoc, updateDoc, getDoc, getDocs, collection, query, orderBy, limit, onSnapshot, writeBatch };
