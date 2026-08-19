import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Movie, Genre } from '../types/movie';

// =============================================
// STORE TYPES
// =============================================
interface MovieStore {
  // ---- State ----
  favorites: Movie[];
  searchQuery: string;
  selectedGenre: number | null;
  genres: Genre[];
  recentSearches: string[];

  // ---- Favorites actions ----
  addFavorite: (movie: Movie) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  clearFavorites: () => void;

  // ---- Search & Filter actions ----
  setSearchQuery: (query: string) => void;
  setSelectedGenre: (genreId: number | null) => void;
  setGenres: (genres: Genre[]) => void;

  // ---- Recent Searches ----
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

// =============================================
// ZUSTAND STORE WITH PERSISTENCE
// =============================================
export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      // ---- Initial State ----
      favorites: [],
      searchQuery: '',
      selectedGenre: null,
      genres: [],
      recentSearches: [],

      // ---- Favorites ----
      addFavorite: (movie) =>
        set((state) => {
          if (state.favorites.some((f) => f.id === movie.id)) return state;
          return { favorites: [movie, ...state.favorites] };
        }),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),

      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      clearFavorites: () => set({ favorites: [] }),

      // ---- Search & Filter ----
      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedGenre: (genreId) => set({ selectedGenre: genreId }),

      setGenres: (genres) => set({ genres }),

      // ---- Recent Searches ----
      addRecentSearch: (query) => {
        if (!query.trim()) return;
        set((state) => {
          const filtered = state.recentSearches.filter(
            (s) => s.toLowerCase() !== query.toLowerCase()
          );
          return { recentSearches: [query, ...filtered].slice(0, 8) };
        });
      },

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'movie-tracker-store', // localStorage key
      storage: createJSONStorage(() => localStorage),
      // Only persist these fields
      partialize: (state) => ({
        favorites: state.favorites,
        recentSearches: state.recentSearches,
      }),
    }
  )
);
