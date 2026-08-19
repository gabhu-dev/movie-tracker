import { useEffect, useState } from 'react';
import { getGenres } from '../api/tmdb';
import { useMovieStore } from '../store/useMovieStore';

/**
 * Hook that loads genres on mount and stores them in Zustand
 */
export const useGenres = () => {
  const { genres, setGenres } = useMovieStore();
  const [loading, setLoading] = useState(genres.length === 0);

  useEffect(() => {
    if (genres.length > 0) return;
    getGenres()
      .then(setGenres)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line

  return { genres, loading };
};

/**
 * Resolves genre names from IDs
 */
export const useGenreNames = (genreIds: number[]): string[] => {
  const genres = useMovieStore((s) => s.genres);
  return genreIds
    .map((id) => genres.find((g) => g.id === id)?.name)
    .filter(Boolean) as string[];
};
