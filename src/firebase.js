// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA6E57r-cXlPUg6w9-NcxEhy9dLRbjLtpw",
  authDomain: "mykanbanboard-f4027.firebaseapp.com",
  projectId: "mykanbanboard-f4027",
  storageBucket: "mykanbanboard-f4027.firebasestorage.app",
  messagingSenderId: "658296502132",
  appId: "1:658296502132:web:60ce2b55ca6077ce099e21",
  measurementId: "G-FBDL3JSY3K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const db = getFirestore()
export const googleProvider = new GoogleAuthProvider()

export const signInWithGoogle = () => signInWithPopup(auth, googleProvider)
export const logout = () =>signOut(auth)