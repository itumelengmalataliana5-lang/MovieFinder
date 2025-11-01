import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/tmdb';
import { getMyReviews, deleteReview, getCurrentUser } from '../services/reviews';
import { useNavigate } from 'react-router-dom';

export default function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    // redirect to auth if not signed in
    const current = getCurrentUser();
    if (!current) {
      navigate('/auth');
      return;
    }
    async function load() {
      try {
        setLoading(true);
        const data = await getMyReviews();
        if (!mounted) return;
        setReviews(data || []);
        const user = getCurrentUser();
        setUserName(user ? (user.displayName || user.email) : '');
      } catch (err) {
        console.error('Failed to load my reviews', err);
        setError('Failed to load your reviews.');
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, []);

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    
    try {
      await deleteReview(reviewId);
      // reload list
      const data = await getMyReviews();
      setReviews(data || []);
    } catch (error) {
      console.error('Error deleting review:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="my-reviews">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>My Reviews</h2>
          {userName && <div className="text-muted">Signed in as <strong>{userName}</strong></div>}
        </div>
        <Link to="/movies" className="btn btn-primary">
          Browse Movies
        </Link>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-5">
          <div className="mb-3">
            <i className="bi bi-journal-text display-4 text-muted"></i>
          </div>
          <h3 className="h4 mb-3">No Reviews Yet</h3>
          <p className="text-muted mb-4">
            You haven't written any reviews yet. Start by exploring movies and sharing your thoughts!
          </p>
          <Link to="/movies" className="btn btn-primary">
            Discover Movies
          </Link>
        </div>
      ) : (
        <div className="row">
          {reviews.map(review => (
            <div key={review.id} className="col-12 mb-4">
              <div className="card shadow-sm">
                <div className="row g-0">
                  <div className="col-md-2">
                    <Link to={`/movies/${review.movieId}`}>
                      {review.itemId && (
                        review.itemTitle ? (
                          <img
                            src={getImageUrl(review.itemPoster || review.poster_path)}
                            alt={review.itemTitle}
                            className="img-fluid rounded-start"
                            style={{ height: '100%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div className="bg-light h-100 d-flex align-items-center justify-content-center">
                            <i className="bi bi-film fs-1 text-muted"></i>
                          </div>
                        )
                      )}
                    </Link>
                  </div>
                  <div className="col-md-10">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title mb-0">
                          <Link 
                            to={`/movies/${review.movieId}`}
                            className="text-decoration-none"
                          >
                            {review.itemTitle || 'Movie'}
                          </Link>
                        </h5>
                        <div className="badge bg-primary">
                          {review.rating} / 5
                        </div>
                      </div>
                      
                      <p className="card-text">{review.text}</p>
                      
                      <div className="d-flex justify-content-between align-items-center">
                          <small className="text-muted">
                          Reviewed on {new Date(review.createdAt).toLocaleDateString()}
                        </small>
                        <div className="btn-group">
                          <Link
                            to={`/movies/${review.movieId}/edit-review/${review.id}`}
                            className="btn btn-sm btn-outline-primary"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDeleteReview(review.id)}
                            className="btn btn-sm btn-outline-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
