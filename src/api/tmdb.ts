import axios from 'axios';
import type {
  Movie,
  MovieDetail,
  Credits,
  Genre,
  TMDBResponse,
} from '../types/movie';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL as string;
export const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL as string;

// Axios instance pre-configured for TMDB
const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'es-ES', // Spanish results
  },
});

// Image URL helpers
export const getPosterUrl = (path: string | null, size = 'w500'): string => {
  if (!path) return '/no-poster.svg';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getBackdropUrl = (path: string | null, size = 'w1280'): string => {
  if (!path) return '';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getProfileUrl = (path: string | null, size = 'w185'): string => {
  if (!path) return '/no-avatar.svg';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// =============================================
// API FUNCTIONS
// =============================================

/** Get trending movies of the week */
export const getTrending = async (page = 1): Promise<TMDBResponse<Movie>> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>('/trending/movie/week', {
    params: { page },
  });
  return data;
};

/** Search movies by query string */
export const searchMovies = async (
  query: string,
  page = 1
): Promise<TMDBResponse<Movie>> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>('/search/movie', {
    params: { query, page, include_adult: false },
  });
  return data;
};

/** Get full movie detail */
export const getMovieDetail = async (id: number): Promise<MovieDetail> => {
  const { data } = await tmdb.get<MovieDetail>(`/movie/${id}`);
  return data;
};

/** Get movie cast and crew */
export const getMovieCredits = async (id: number): Promise<Credits> => {
  const { data } = await tmdb.get<Credits>(`/movie/${id}/credits`);
  return data;
};

/** Get similar movies */
export const getSimilarMovies = async (
  id: number,
  page = 1
): Promise<TMDBResponse<Movie>> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>(
    `/movie/${id}/similar`,
    { params: { page } }
  );
  return data;
};

/** Get all movie genres */
export const getGenres = async (): Promise<Genre[]> => {
  const { data } = await tmdb.get<{ genres: Genre[] }>('/genre/movie/list');
  return data.genres;
};

/** Discover movies by genre */
export const discoverByGenre = async (
  genreId: number,
  page = 1
): Promise<TMDBResponse<Movie>> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>('/discover/movie', {
    params: {
      with_genres: genreId,
      sort_by: 'popularity.desc',
      page,
    },
  });
  return data;
};

/** Get popular movies */
export const getPopular = async (page = 1): Promise<TMDBResponse<Movie>> => {
  const { data } = await tmdb.get<TMDBResponse<Movie>>('/movie/popular', {
    params: { page },
  });
  return data;
};
