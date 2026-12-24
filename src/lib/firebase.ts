import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDMxmzTZeGcGZBeRkStUdShlddBdJHTtLo",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "bca-nextsem.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "bca-nextsem",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "bca-nextsem.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "983453487133",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:983453487133:web:34d80214bd9d961e01b6f4",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-1PVR08D9YQ",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account",
});
const db = getFirestore(app);

async function signInWithGoogle() {
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (popupErr: unknown) {
    const code =
      typeof popupErr === "object" && popupErr !== null && "code" in popupErr
        ? String((popupErr as { code?: string }).code)
        : "";
    if (
      code === "auth/popup-blocked" ||
      code === "auth/cancelled-popup-request" ||
      code === "auth/popup-closed-by-user" ||
      code === "auth/internal-error"
    ) {
      return await signInWithRedirect(auth, googleProvider);
    }
    throw popupErr;
  }
}

export { app, auth, db, signInWithGoogle };
