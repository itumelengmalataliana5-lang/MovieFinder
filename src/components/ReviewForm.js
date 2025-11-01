import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateProfile } from 'firebase/auth';
import { addReview, updateReview, getCurrentUser } from '../services/reviews';
import { auth } from '../firebase';

export default function ReviewForm({ itemType, itemId, itemTitle, existing, onSaved }) {
  const [rating, setRating] = useState(existing ? existing.rating : 5);
  const [text, setText] = useState(existing ? existing.text : '');
  const [userName, setUserName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    // auth.currentUser may be null when not logged in. Guard against null
    if (user) {
      // Firebase user has displayName or email; some code expected `name` so try both
      setUserName(user.displayName || user.name || user.email || 'You');
      setIsLoggedIn(true);
    } else {
      setUserName('You');
      setIsLoggedIn(false);
    }
  }, []);

  async function submit(e) {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      // Not logged in - prompt to sign in
      // You can change this to open a modal or redirect to auth page
      // For now navigate to /auth
      // eslint-disable-next-line no-alert
      alert('Please sign in to leave a review.');
      navigate('/auth');
      return;
    }

    setIsSaving(true);
    try {
      // If the user changed their display name in the form, update Firebase profile
      try {
        if (auth.currentUser && auth.currentUser.displayName !== userName) {
          await updateProfile(auth.currentUser, { displayName: userName });
        }
      } catch (err) {
        console.error('Failed to update user profile displayName', err);
        // proceed — we'll still save the review with the provided name
      }

      if (existing) {
        const updated = await updateReview(existing.id, { rating: Number(rating), text, userName });
        onSaved && onSaved(updated);
        setSuccessMsg('Review updated');
        setTimeout(() => setSuccessMsg(''), 3000);
        return;
      }

      const review = await addReview({ itemType, itemId, itemTitle, rating: Number(rating), text, userName });
      onSaved && onSaved(review);
      setRating(5);
      setText('');
      setSuccessMsg('Review submitted');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      console.error('Failed to save review', err);
      // show inline error
      setSuccessMsg('Failed to save review');
      setTimeout(() => setSuccessMsg(''), 3000);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6 className="card-title">Leave a review</h6>
        <form onSubmit={submit}>
          <div className="mb-2">
            <label className="form-label small">Name</label>
            {/* Allow editing name when logged in so users can change how their review is displayed */}
            <input className="form-control" value={userName} onChange={e => setUserName(e.target.value)} disabled={!isLoggedIn} />
            {!isLoggedIn && <div className="form-text">Sign in to set your display name for reviews.</div>}
          </div>
          <div className="mb-2">
            <label className="form-label small">Rating</label>
            <select className="form-select" value={rating} onChange={e => setRating(e.target.value)}>
              <option value={5}>5</option>
              <option value={4}>4</option>
              <option value={3}>3</option>
              <option value={2}>2</option>
              <option value={1}>1</option>
            </select>
          </div>
          <div className="mb-2">
            <label className="form-label small">Review</label>
            <textarea className="form-control" rows={3} value={text} onChange={e => setText(e.target.value)} />
          </div>
          <div className="text-end">
            <button className="btn btn-primary" type="submit" disabled={( !isLoggedIn && !existing) || isSaving}>
              {isSaving && <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>}
              {existing ? (isSaving ? 'Updating...' : 'Update') : (isSaving ? 'Submitting...' : 'Submit')}
            </button>
          </div>
          {successMsg && (
            <div className="mt-2">
              <div className="alert alert-success py-2">{successMsg}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
