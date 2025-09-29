// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration - prefer Vite env vars (VITE_FIREBASE_*) with fallbacks
// For Vite, define these in an .env file as VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, etc.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyC0sDTh4LnAsAR6T8z_hVLTegXSEqSkhpo",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "tecknoalata.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "tecknoalata",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "tecknoalata.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "246958230583",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:246958230583:web:aeb2f06a5951372b8703b2",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-4SDKMYN6CY",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Analytics can fail in some environments (SSR); guard it
let analytics;
try {
  analytics = getAnalytics(app);
} catch (e) {
  // ignore
}

// Auth
import { getAuth } from "firebase/auth";
const auth = getAuth(app);

export { app, auth, analytics };