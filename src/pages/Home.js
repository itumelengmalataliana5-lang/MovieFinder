import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { getPopularMovies } from '../services/tmdb';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [popularMovies, setPopularMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPopularMovies() {
      try {
        const data = await getPopularMovies();
        setPopularMovies(data.results?.slice(0, 4) || []);
      } catch (error) {
        console.error('Error loading popular movies:', error);
      } finally {
        setLoading(false);
      }
    }
    loadPopularMovies();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5 mb-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold mb-3">Welcome to MovieFinder</h1>
              <p className="lead mb-4">
                Discover amazing movies, share your thoughts, and connect with fellow movie enthusiasts.
              </p>
              <div className="d-flex gap-2">
                <Link to="/movies" className="btn btn-light btn-lg">
                  Browse Movies
                </Link>
                <form className="d-flex" onSubmit={e => {
                  e.preventDefault();
                  const q = e.currentTarget.search?.value;
                  if (q) navigate(`/movies?q=${encodeURIComponent(q)}&page=1`);
                }}>
                  <input name="search" className="form-control ms-2" placeholder="Search movies..." />
                  <button className="btn btn-dark ms-2">Search</button>
                </form>
              </div>
            </div>
            <div className="col-md-6 d-none d-md-block">
              {/* We can add a hero image here later */}
              <div className="bg-light rounded shadow-sm" style={{ height: '300px' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Sections */}
      <div className="container">
        {/* Popular Movies Section */}
        <section className="mb-5">
          <h2 className="mb-4">Popular Movies</h2>
          <div className="row g-4">
            {loading ? (
              // Loading state
              Array(4).fill().map((_, i) => (
                <div key={i} className="col-sm-6 col-md-3">
                  <div className="card h-100 shadow-sm">
                    <div className="bg-light" style={{ height: '300px' }}></div>
                    <div className="card-body">
                      <div className="placeholder-glow">
                        <span className="placeholder col-6"></span>
                        <span className="placeholder col-8"></span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Loaded state
              popularMovies.map(movie => (
                <div key={movie.id} className="col-sm-6 col-md-3">
                  <MovieCard movie={movie} />
                </div>
              ))
            )}
          </div>
          <div className="text-center mt-4">
            <Link to="/movies" className="btn btn-outline-primary">
              View All Movies
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-5">
          <h2 className="text-center mb-4">Why Choose MovieFinder?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="text-center p-4">
                <i className="bi bi-search fs-1 text-primary mb-3"></i>
                <h3>Discover</h3>
                <p className="text-muted">Find your next favorite movie from our vast collection.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center p-4">
                <i className="bi bi-star fs-1 text-primary mb-3"></i>
                <h3>Review</h3>
                <p className="text-muted">Share your thoughts and rate the movies you've watched.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center p-4">
                <i className="bi bi-people fs-1 text-primary mb-3"></i>
                <h3>Connect</h3>
                <p className="text-muted">Join a community of movie enthusiasts like yourself.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
