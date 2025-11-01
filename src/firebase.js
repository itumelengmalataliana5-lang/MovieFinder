// src/firebase.js
// Initialize Firebase using environment variables. Create a .env.local with
// REACT_APP_FIREBASE_* keys (see .env.example).
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
// analytics is optional — only initialize if measurementId is provided
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBS2vYsqCpOrCpRCmwHHVaDiAKAvIVqSGs",
  authDomain: "project-8392b.firebaseapp.com",
  projectId: "project-8392b",
  storageBucket: "project-8392b.firebasestorage.app",
  messagingSenderId: "572088333171",
  appId: "1:572088333171:web:476af7f8c6505ff8d1cb06",
  measurementId: "G-5DD5CB3FFG"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Export analytics only when measurementId is present to avoid errors in some environments
export const analytics = (firebaseConfig.measurementId) ? getAnalytics(app) : null;

// Small helpers used in services/auth.js and elsewhere
export const getCurrentUser = () => auth.currentUser;
export const isUserLoggedIn = () => !!auth.currentUser;
export const getUserDisplayName = () => {
  const user = auth.currentUser;
  return user ? (user.displayName || user.email) : null;
};
