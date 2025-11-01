import axios from 'axios';

const BASE_URL = '/api/tmdb'; // Use proxy to backend

// Create axios instance with common configuration
const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    language: 'en-US',
  },
});

// Add response interceptor for error handling
tmdbApi.interceptors.response.use(
  response => response,
  error => {
    console.error('TMDB API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export async function searchMovies(query, page = 1) {
  try {
    const res = await tmdbApi.get('/search/movie', {
      params: {
        query,
        page,
        include_adult: false,
      },
    });
    return res.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export async function getMovieDetails(movieId) {
  try {
    const res = await tmdbApi.get(`/movie/${movieId}`, {
      params: {
        append_to_response: 'credits,videos,reviews',
      },
    });
    return res.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
}

export async function getPopularMovies(page = 1) {
  try {
    const res = await tmdbApi.get('/movie/popular', {
      params: { page },
    });
    return res.data;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export async function getUpcomingMovies(page = 1) {
  try {
    const res = await tmdbApi.get('/movie/upcoming', {
      params: { page },
    });
    return res.data;
  } catch (error) {
    console.error('Error fetching upcoming movies:', error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export async function getTopRatedMovies(page = 1) {
  try {
    const res = await tmdbApi.get('/movie/top_rated', {
      params: { page },
    });
    return res.data;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export async function getSimilarMovies(movieId, page = 1) {
  try {
    const res = await tmdbApi.get(`/movie/${movieId}/similar`, {
      params: { page },
    });
    return res.data;
  } catch (error) {
    console.error('Error fetching similar movies:', error);
    return { results: [], total_pages: 0, total_results: 0 };
  }
}

export function getImageUrl(path, size = 'w500') {
  if (!path) return null;
  
  const validSizes = {
    poster: ['w92', 'w154', 'w185', 'w342', 'w500', 'w780', 'original'],
    backdrop: ['w300', 'w780', 'w1280', 'original'],
    profile: ['w45', 'w185', 'h632', 'original'],
  };

  // Default to w500 if size is not valid
  const isValidSize = Object.values(validSizes).some(sizes => sizes.includes(size));
  const finalSize = isValidSize ? size : 'w500';

  return `https://image.tmdb.org/t/p/${finalSize}${path}`;
}

// Helper function to format movie data
export function formatMovieData(movie) {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterPath: getImageUrl(movie.poster_path),
    backdropPath: getImageUrl(movie.backdrop_path, 'w1280'),
    releaseDate: movie.release_date,
    voteAverage: movie.vote_average,
    voteCount: movie.vote_count,
    runtime: movie.runtime,
    genres: movie.genres || [],
    credits: movie.credits,
    videos: movie.videos,
    reviews: movie.reviews,
  };
}
