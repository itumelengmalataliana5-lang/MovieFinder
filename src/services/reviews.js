import axios from 'axios';
import { auth } from '../firebase';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

export function getCurrentUser() {
  return auth.currentUser;
}

export async function addReview({ itemType, itemId, itemTitle, rating, text, userName: providedName }) {
  if (!auth.currentUser) {
    throw new Error('Must be logged in to create a review');
  }

  const reviewData = {
    userId: auth.currentUser.uid,
    userName: providedName || auth.currentUser.displayName || auth.currentUser.email,
    itemType,
    itemId: String(itemId),
    itemTitle,
    rating: Number(rating),
    text: text || ''
  };

  const response = await axios.post(`${API_BASE}/reviews`, reviewData);
  return response.data;
}

export async function updateReview(id, updates) {
  if (!auth.currentUser) {
    throw new Error('Must be logged in to update a review');
  }

  const updateData = {
    ...updates,
    userId: auth.currentUser.uid
  };

  const response = await axios.put(`${API_BASE}/reviews/${id}`, updateData);
  return response.data;
}

export async function deleteReview(id) {
  if (!auth.currentUser) {
    throw new Error('Must be logged in to delete a review');
  }

  await axios.delete(`${API_BASE}/reviews/${id}`, {
    data: { userId: auth.currentUser.uid }
  });
  return true;
}

export async function getReviewsForItem(itemType, itemId) {
  const response = await axios.get(`${API_BASE}/reviews`, {
    params: { itemType, itemId }
  });
  return response.data.map(review => ({
    ...review,
    createdAt: new Date(review.createdAt),
    updatedAt: new Date(review.updatedAt)
  }));
}

export async function getMyReviews() {
  if (!auth.currentUser) {
    return [];
  }

  const response = await axios.get(`${API_BASE}/reviews`, {
    params: { userId: auth.currentUser.uid }
  });
  return response.data.map(review => ({
    ...review,
    createdAt: new Date(review.createdAt),
    updatedAt: new Date(review.updatedAt)
  }));
}

// Helper function to check if a user has reviewed an item
export async function hasUserReviewedItem(itemType, itemId) {
  if (!auth.currentUser) return false;

  const reviews = await getReviewsForItem(itemType, itemId);
  return reviews.some(review => review.userId === auth.currentUser.uid);
}
