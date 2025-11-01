import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { searchRestaurants } from '../services/restaurants';

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load initial results
    searchRestaurants('', 'nearby')
      .then(setRestaurants)
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!query && !location) return;
    
    setLoading(true);
    try {
      const results = await searchRestaurants(query, location);
      setRestaurants(results || []);
    } catch (error) {
      console.error('Error searching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to render price level
  const renderPrice = (price) => {
    return price ? <span className="text-muted ms-2">{price}</span> : null;
  };

  // Helper function to render rating stars
  const renderRating = (rating) => {
    if (!rating) return null;
    const stars = "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating));
    return (
      <span className="text-warning" title={`${rating} out of 5 stars`}>
        {stars}
      </span>
    );
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Find Restaurants</h2>
      
      <form onSubmit={handleSearch} className="mb-4">
        <div className="row g-3">
          <div className="col-sm-5">
            <input
              type="text"
              className="form-control"
              placeholder="Search restaurants..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="col-sm-5">
            <input
              type="text"
              className="form-control"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="col-sm-2">
            <button 
              type="submit" 
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              ) : (
                'Search'
              )}
            </button>
          </div>
        </div>
      </form>

      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {restaurants.map(restaurant => (
            <div key={restaurant.fsq_id || restaurant.id} className="col">
              <div className="card h-100 shadow-sm">
                {restaurant.photo && (
                  <img 
                    src={restaurant.photo} 
                    className="card-img-top" 
                    alt={restaurant?.name || 'Restaurant'}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title d-flex justify-content-between align-items-center">
                    <span>{restaurant?.name || 'Unknown'}</span>
                    {renderPrice(restaurant?.price)}
                  </h5>
                  <div className="mb-2">
                    {renderRating(restaurant.rating)}
                    {restaurant.review_count && (
                      <small className="text-muted ms-2">
                        ({restaurant.review_count} reviews)
                      </small>
                    )}
                  </div>
                  <p className="card-text">
                    {(restaurant.categories?.map(cat => cat.name).join(', ')) || ''}
                  </p>
                  <p className="card-text small text-muted">
                    {restaurant.location?.formatted_address || ''}
                  </p>
                  {restaurant.description && (
                    <p className="card-text small">
                      {restaurant.description}
                    </p>
                  )}
                </div>
                <div className="card-footer bg-transparent border-top-0">
                  <Link 
                    to={`/restaurant/${restaurant.fsq_id || restaurant.id}`} 
                    className="btn btn-outline-primary w-100"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
          {restaurants.length === 0 && !loading && (
            <div className="col-12 text-center my-5">
              <p className="text-muted">No restaurants found. Try adjusting your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
