import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function ReviewForm() {
  const { id: movieId, reviewId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState(null);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: ''
  });

  // Later we'll load the movie details and existing review if editing
  useEffect(() => {
    // This will be implemented when we have Firebase
    async function loadData() {
      // Load movie details and existing review if editing
    }
    loadData();
  }, [movieId, reviewId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // This will be implemented when we have Firebase
      if (reviewId) {
        // Update existing review
      } else {
        // Create new review
      }
      navigate(`/movies/${movieId}`);
    } catch (error) {
      console.error('Error saving review:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (newRating) => {
    setFormData(prev => ({ ...prev, rating: newRating }));
  };

  return (
    <div className="review-form">
      <h2 className="mb-4">{reviewId ? 'Edit Review' : 'Add Review'}</h2>
      
      {movie && (
        <div className="card mb-4">
          <div className="row g-0">
            <div className="col-md-2">
              {movie.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                  className="img-fluid rounded-start"
                />
              )}
            </div>
            <div className="col-md-10">
              <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>
                <p className="card-text">{movie.release_date?.split('-')[0]}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Rating Stars */}
        <div className="mb-3">
          <label className="form-label">Rating</label>
          <div>
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                className={`btn btn-link text-decoration-none ${formData.rating >= star ? 'text-warning' : 'text-muted'}`}
                onClick={() => handleRatingChange(star)}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* Review Text */}
        <div className="mb-3">
          <label htmlFor="comment" className="form-label">Your Review</label>
          <textarea
            id="comment"
            className="form-control"
            rows="5"
            value={formData.comment}
            onChange={e => setFormData(prev => ({ ...prev, comment: e.target.value }))}
            required
          />
        </div>

        {/* Submit Button */}
        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              reviewId ? 'Update Review' : 'Post Review'
            )}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate(`/movies/${movieId}`)}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}