import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { searchMovies, getPopularMovies } from '../services/tmdb';

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: parseInt(searchParams.get('page') || '1'),
    totalPages: 0,
    totalResults: 0
  });

  const query = searchParams.get('q') || '';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    async function loadMovies() {
      setLoading(true);
      setError(null);
      
      try {
        const data = query 
          ? await searchMovies(query, page)
          : await getPopularMovies(page);

        setMovies(data.results || []);
        setPagination({
          currentPage: page,
          totalPages: data.total_pages || 0,
          totalResults: data.total_results || 0
        });
      } catch (error) {
        console.error('Error loading movies:', error);
        setError('Failed to load movies. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [query, page]);

  const handleSearch = (e) => {
    e?.preventDefault();
    const formData = new FormData(e.target);
    const searchQuery = formData.get('searchQuery');
    
    if (!searchQuery) {
      setSearchParams({});
    } else {
      setSearchParams({ q: searchQuery, page: '1' });
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    
    setSearchParams({
      ...(query ? { q: query } : {}),
      page: newPage.toString()
    });
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="movies-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>{query ? 'Search Results' : 'Popular Movies'}</h1>
        
        <form onSubmit={handleSearch} className="d-flex gap-2">
          <input
            type="search"
            name="searchQuery"
            className="form-control"
            placeholder="Search movies..."
            defaultValue={query}
            disabled={loading}
          />
          <button 
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              <i className="bi bi-search"></i>
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {query && pagination.totalResults > 0 && (
        <p className="text-muted mb-4">
          Found {pagination.totalResults.toLocaleString()} results for "{query}"
        </p>
      )}

      {loading ? (
        // Loading skeleton
        <div className="row g-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card shadow-sm">
                <div className="card-img-top bg-light" style={{ height: '400px' }}></div>
                <div className="card-body">
                  <div className="placeholder-glow">
                    <span className="placeholder col-6"></span>
                    <span className="placeholder col-8"></span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="row g-4">
            {movies.map(movie => (
              <div key={movie.id} className="col-sm-6 col-md-4 col-lg-3">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>

          {movies.length === 0 && (
            <div className="text-center py-5">
              <div className="mb-3">
                <i className="bi bi-film display-4 text-muted"></i>
              </div>
              <h3 className="h4 mb-3">No Movies Found</h3>
              <p className="text-muted">
                {query 
                  ? 'Try different keywords or check the spelling.'
                  : 'Popular movies will appear here.'
                }
              </p>
            </div>
          )}

          {pagination.totalPages > 1 && (
            <nav className="mt-4" aria-label="Movie navigation">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page <= 1}
                  >
                    Previous
                  </button>
                </li>

                {/* First page */}
                {page > 2 && (
                  <li className="page-item">
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(1)}
                    >
                      1
                    </button>
                  </li>
                )}

                {/* Ellipsis */}
                {page > 3 && (
                  <li className="page-item disabled">
                    <span className="page-link">...</span>
                  </li>
                )}

                {/* Current and surrounding pages */}
                {[...Array(3)].map((_, i) => {
                  const pageNum = page + i - 1;
                  if (pageNum < 1 || pageNum > pagination.totalPages) return null;
                  return (
                    <li 
                      key={pageNum}
                      className={`page-item ${pageNum === page ? 'active' : ''}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </button>
                    </li>
                  );
                })}

                {/* Ellipsis */}
                {page < pagination.totalPages - 2 && (
                  <li className="page-item disabled">
                    <span className="page-link">...</span>
                  </li>
                )}

                {/* Last page */}
                {page < pagination.totalPages - 1 && (
                  <li className="page-item">
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(pagination.totalPages)}
                    >
                      {pagination.totalPages}
                    </button>
                  </li>
                )}

                <li className={`page-item ${page >= pagination.totalPages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page >= pagination.totalPages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  );
}