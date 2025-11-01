import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getRestaurantDetails } from '../services/restaurants';
import ReviewsList from '../components/ReviewsList';
import ReviewForm from '../components/ReviewForm';

export default function RestaurantDetails() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editTarget, setEditTarget] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getRestaurantDetails(id);
        setPlace(data);
      } catch (err) {
        console.error('Error loading restaurant details:', err);
        setError('Failed to load restaurant details. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  // Helper function to render rating stars
  const renderRating = (rating) => {
    if (!rating) return null;
    const stars = "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating));
    return (
      <div className="mb-2">
        <span className="text-warning" title={`${rating} out of 5 stars`}>
          {stars}
        </span>
        {place.review_count && (
          <small className="text-muted ms-2">
            ({place.review_count} reviews)
          </small>
        )}
      </div>
    );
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

  if (!place) {
    return (
      <div className="alert alert-warning" role="alert">
        Restaurant not found.
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4 mb-4">
          {place.photo ? (
            <img 
              src={place.photo} 
              className="img-fluid rounded shadow" 
              alt={place?.name || 'Restaurant'}
              style={{ width: '100%', height: '300px', objectFit: 'cover' }}
            />
          ) : (
            <div 
              className="bg-light rounded d-flex align-items-center justify-content-center"
              style={{ height: '300px' }}
            >
              <span className="text-muted">No image available</span>
            </div>
          )}
        </div>
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-start">
            <h1 className="mb-3">{place?.name || 'Restaurant'}</h1>
            {place.price && (
              <span className="badge bg-secondary">{place.price}</span>
            )}
          </div>
          
          {renderRating(place.rating)}

          {place.categories?.length > 0 && (
            <p className="text-primary mb-2">
              {(place.categories?.map(c => c.name).join(' • ')) || ''}
            </p>
          )}

          <p className="text-muted">
            <i className="bi bi-geo-alt me-2"></i>
            {place.location?.formatted_address || ''}
          </p>

          {place.description && (
            <div className="mb-4">
              <h5>About</h5>
              <p>{place.description}</p>
            </div>
          )}

          {place.hours && (
            <div className="mb-4">
              <h5>Hours</h5>
              <p className="mb-0">{place.hours}</p>
            </div>
          )}

          {(place.tel || place.website) && (
            <div className="mb-4">
              <h5>Contact</h5>
              {place.tel && (
                <p className="mb-1">
                  <i className="bi bi-telephone me-2"></i>
                  <a href={`tel:${place.tel}`}>{place.tel}</a>
                </p>
              )}
              {place.website && (
                <p className="mb-0">
                  <i className="bi bi-globe me-2"></i>
                  <a href={place.website} target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                </p>
              )}
            </div>
          )}

          <div className="mt-4">
            <h4>Reviews</h4>
            <ReviewForm 
              itemType="restaurant" 
              itemId={id} 
              itemTitle={place?.name || ''} 
              existing={editTarget} 
              onSaved={() => setEditTarget(null)} 
            />
            <ReviewsList 
              itemType="restaurant" 
              itemId={id} 
              onEdit={r => setEditTarget(r)} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
