import React, { useState, useEffect } from 'react';
import { getReviewsForItem, deleteReview, getCurrentUser, getMyReviews } from '../services/reviews';

export default function ReviewsList({ itemType, itemId, onEdit }) {
  const [reviews, setReviews] = useState([]);
  const [me, setMe] = useState(null);

  async function load() {
    try {
      const data = await getReviewsForItem(itemType, itemId);
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load reviews', err);
      setReviews([]);
    }
  }

  useEffect(() => {
    let mounted = true;
    // getCurrentUser is synchronous (reads auth.currentUser)
    const current = getCurrentUser();
    if (mounted) setMe(current);
    // load reviews
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemType, itemId]);

  function handleDelete(id) {
    if (!window.confirm('Delete this review?')) return;
    // perform delete then reload
    deleteReview(id).then(() => load()).catch(err => console.error('Delete failed', err));
  }

  return (
    <div>
      {reviews.length === 0 && <p className="text-muted">No reviews yet.</p>}
      {reviews.map(r => (
        <div className="card mb-2" key={r.id}>
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <div>
                <strong>{r.userName}</strong>
                <span className="text-muted small ms-2">{new Date(r.createdAt).toLocaleString()}</span>
              </div>
              <div>
                <span className="badge bg-primary">{r.rating} ★</span>
              </div>
            </div>
            <p className="mt-2 mb-0">{r.text}</p>
            <div className="mt-2 text-end">
              {me && me.uid === r.userId && (
                <>
                  <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => onEdit && onEdit(r)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
