import React from 'react';
import { Link } from 'react-router-dom';
import defaultImage from '../assets/restaurant-placeholder.jpg';

export default function RestaurantCard({ restaurant }) {
  return (
    <div className="card h-100 shadow-sm hover-effect">
      <div className="card-img-wrapper">
        <img 
          src={restaurant.photo || defaultImage} 
          className="card-img-top" 
          alt={restaurant?.name || 'Restaurant'}
          onError={(e) => e.target.src = defaultImage}
        />
        {restaurant.rating && (
          <div className="rating-badge">
            <span>★ {restaurant.rating}</span>
          </div>
        )}
      </div>
      <div className="card-body d-flex flex-column">
  <h5 className="card-title text-truncate">{restaurant?.name || 'Unknown'}</h5>
        <p className="text-muted small mb-2">
          {restaurant.location?.formatted_address || restaurant.location?.locality || 'Location unavailable'}
        </p>
        {restaurant?.categories && (
          <p className="text-muted small mb-2">
            {(restaurant.categories.map(c => c.name).join(' • ')) || ''}
          </p>
        )}
        <p className="card-text flex-grow-1">
          {restaurant.description 
            ? `${restaurant.description.substring(0, 100)}${restaurant.description.length > 100 ? '...' : ''}`
            : 'No description available'}
        </p>
        <Link 
          to={`/restaurant/${restaurant.fsq_id || restaurant.id}`} 
          className="btn btn-outline-primary mt-auto"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}