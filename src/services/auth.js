import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../firebase';

// Register a new user
export async function registerUser(email, password, displayName) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  
  if (displayName) {
    await updateProfile(userCredential.user, {
      displayName: displayName
    });
  }
  
  return userCredential.user;
}

// Sign in existing user
export async function loginUser(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

// Sign out current user
export async function logoutUser() {
  await signOut(auth);
}

// Reset password
export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

// Get current user
export function getCurrentUser() {
  return auth.currentUser;
}

// Subscribe to auth state changes
export function onAuthStateChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// Update user profile
export async function updateUserProfile(displayName, photoURL) {
  if (!auth.currentUser) throw new Error('No user logged in');
  
  await updateProfile(auth.currentUser, {
    displayName: displayName,
    photoURL: photoURL
  });
  
  return auth.currentUser;
}

// Check if user is authenticated
export function isAuthenticated() {
  return !!auth.currentUser;
}

// Get user's display name or email
export function getUserDisplayName() {
  const user = auth.currentUser;
  return user ? (user.displayName || user.email) : null;
}