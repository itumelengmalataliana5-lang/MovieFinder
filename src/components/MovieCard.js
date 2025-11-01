import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/tmdb';

export default function MovieCard({ movie }) {
  // Format release date to show only the year
  const releaseYear = movie.release_date?.split('-')[0];
  
  // Calculate vote average to display as a percentage
  const rating = movie.vote_average ? Math.round((movie.vote_average / 10) * 100) : null;

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-img-wrapper position-relative">
        {movie.poster_path ? (
          <img 
            src={getImageUrl(movie.poster_path)} 
            className="card-img-top" 
            alt={movie.title}
            style={{ height: '300px', objectFit: 'cover' }}
          />
        ) : (
          <div 
            className="bg-light d-flex align-items-center justify-content-center"
            style={{ height: '300px' }}
          >
            <i className="bi bi-film fs-1 text-muted"></i>
          </div>
        )}
        {rating && (
          <div 
            className="position-absolute top-0 end-0 m-2 badge"
            style={{ 
              backgroundColor: rating >= 70 ? '#2ecc71' : rating >= 50 ? '#f1c40f' : '#e74c3c'
            }}
          >
            {rating}%
          </div>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={movie.title}>
          {movie.title}
        </h5>
        {releaseYear && (
          <p className="text-muted small mb-2">{releaseYear}</p>
        )}
        <p className="card-text small text-muted mb-3" style={{flex: 1}}>
          {movie.overview 
            ? `${movie.overview.substring(0, 100)}${movie.overview.length > 100 ? '...' : ''}`
            : 'No description available.'
          }
        </p>
        <Link 
          to={`/movies/${movie.id}`} 
          className="btn btn-outline-primary mt-auto stretched-link"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
