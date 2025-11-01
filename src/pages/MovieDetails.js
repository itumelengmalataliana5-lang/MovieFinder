import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, getImageUrl, getSimilarMovies } from '../services/tmdb';
import ReviewsList from '../components/ReviewsList';
import ReviewForm from '../components/ReviewForm';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editTarget, setEditTarget] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      setLoading(true);
      setError(null);
      try {
        const [movieData, similarData] = await Promise.all([
          getMovieDetails(id),
          getSimilarMovies(id)
        ]);
        setMovie(movieData);
        setSimilarMovies(similarData.results?.slice(0, 4) || []);
      } catch (err) {
        setError('Failed to load movie details. Please try again later.');
        console.error('Error loading movie:', err);
      } finally {
        setLoading(false);
      }
    }
    loadMovie();
  }, [id]);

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

  if (!movie) {
    return (
      <div className="alert alert-warning" role="alert">
        Movie not found.
      </div>
    );
  }

  // Format runtime to hours and minutes
  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  // Format date to readable format
  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="movie-details">
      {/* Backdrop Header */}
      {movie.backdrop_path && (
        <div 
          className="movie-backdrop mb-4"
          style={{
            height: '400px',
            background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${getImageUrl(movie.backdrop_path, 'w1280')})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            marginTop: '-1.5rem',
            marginBottom: '2rem',
            position: 'relative'
          }}
        >
          <div className="container h-100">
            <div className="row h-100 align-items-center">
              <div className="col-md-12">
                <h1 className="text-white display-4 fw-bold">{movie.title}</h1>
                {movie.tagline && (
                  <p className="text-white-50 lead mb-0">{movie.tagline}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <div className="row">
          {/* Movie Poster and Quick Info */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm">
              <img 
                src={getImageUrl(movie.poster_path)} 
                alt={movie.title}
                className="card-img-top"
              />
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="badge bg-primary">
                    {movie.vote_average ? `${(movie.vote_average).toFixed(1)}/10` : 'No rating'}
                  </div>
                  {movie.release_date && (
                    <span className="text-muted">
                      {new Date(movie.release_date).getFullYear()}
                    </span>
                  )}
                </div>
                <div className="mb-2">
                  <strong>Runtime:</strong> {formatRuntime(movie.runtime)}
                </div>
                <div className="mb-2">
                  <strong>Release Date:</strong> {formatDate(movie.release_date)}
                </div>
                {movie.genres?.length > 0 && (
                  <div className="mb-3">
                    {movie.genres.map(genre => (
                      <span 
                        key={genre.id} 
                        className="badge bg-secondary me-1"
                      >
                        {genre?.name || 'Unknown'}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Movie Details */}
          <div className="col-md-8">
            {/* Overview */}
            <section className="mb-4">
              <h3>Overview</h3>
              <p className="lead">{movie.overview}</p>
            </section>

            {/* Cast */}
            {movie.credits?.cast?.length > 0 && (
              <section className="mb-4">
                <h3>Top Cast</h3>
                <div className="row g-3">
                  {movie.credits.cast.slice(0, 6).map(actor => (
                    <div key={actor.id} className="col-md-4 col-lg-2">
                      <div className="card h-100">
                        {actor.profile_path ? (
                          <img
                            src={getImageUrl(actor.profile_path, 'w185')}
                            alt={actor?.name || 'Actor'}
                            className="card-img-top"
                          />
                        ) : (
                          <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{height: '175px'}}>
                            <i className="bi bi-person text-muted" style={{fontSize: '2rem'}}></i>
                          </div>
                        )}
                        <div className="card-body p-2">
                          <h6 className="card-title mb-0 text-truncate" title={actor?.name}>
                            {actor?.name || 'Unknown'}
                          </h6>
                          <p className="card-text small text-muted text-truncate" title={actor.character}>
                            {actor.character}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Trailer */}
            {movie.videos?.results?.length > 0 && (
              <section className="mb-4">
                <h3>Trailer</h3>
                <div className="ratio ratio-16x9">
                  <iframe
                    src={`https://www.youtube.com/embed/${movie.videos.results[0].key}`}
                    title="Movie Trailer"
                    allowFullScreen
                  ></iframe>
                </div>
              </section>
            )}

            {/* Reviews Section */}
            <section className="mb-4">
              <h3 className="mb-4">Reviews</h3>
              <ReviewForm 
                itemType="movie" 
                itemId={movie.id} 
                itemTitle={movie.title} 
                existing={editTarget} 
                onSaved={() => setEditTarget(null)} 
              />
              <ReviewsList 
                itemType="movie" 
                itemId={movie.id} 
                onEdit={r => setEditTarget(r)} 
              />
            </section>

            {/* Similar Movies */}
            {similarMovies.length > 0 && (
              <section>
                <h3>Similar Movies</h3>
                <div className="row g-3">
                  {similarMovies.map(similar => (
                    <div key={similar.id} className="col-md-3">
                      <Link 
                        to={`/movies/${similar.id}`}
                        className="text-decoration-none"
                      >
                        <div className="card h-100">
                          {similar.poster_path ? (
                            <img
                              src={getImageUrl(similar.poster_path)}
                              alt={similar.title}
                              className="card-img-top"
                            />
                          ) : (
                            <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{height: '200px'}}>
                              <i className="bi bi-film text-muted" style={{fontSize: '2rem'}}></i>
                            </div>
                          )}
                          <div className="card-body">
                            <h6 className="card-title text-truncate mb-0">
                              {similar.title}
                            </h6>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
