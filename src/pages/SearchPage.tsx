import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Clock, X } from 'lucide-react';
import { searchMovies, discoverByGenre } from '../api/tmdb';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies/MovieGrid';
import { MovieSkeleton } from '../components/movies/MovieSkeleton';
import { SearchBar } from '../components/ui/SearchBar';
import { GenreFilter } from '../components/ui/GenreFilter';
import { useMovieStore } from '../store/useMovieStore';
import { useGenres } from '../hooks/useGenres';

const useDebounce = <T,>(value: T, delay: number): T => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
};

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';

  const {
    searchQuery, setSearchQuery,
    selectedGenre, setSelectedGenre,
    recentSearches, addRecentSearch, clearRecentSearches,
  } = useMovieStore();

  const { genres } = useGenres();

  const [localQuery, setLocalQuery] = useState(urlQuery || searchQuery);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedQuery = useDebounce(localQuery, 400);

  // Sync URL query on mount
  useEffect(() => {
    if (urlQuery) setLocalQuery(urlQuery);
  }, []); // eslint-disable-line

  const fetchMovies = useCallback(async (q: string, genre: number | null, p: number) => {
    setLoading(true);
    try {
      let res;
      if (q.trim()) {
        res = await searchMovies(q.trim(), p);
      } else if (genre) {
        res = await discoverByGenre(genre, p);
      } else {
        setMovies([]);
        setLoading(false);
        return;
      }
      setMovies(p === 1 ? (res.results ?? []) : (prev) => [...prev, ...(res.results ?? [])]);
      setTotalPages(res.total_pages ?? 1);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPage(1);
    fetchMovies(debouncedQuery, selectedGenre, 1);
    if (debouncedQuery.trim()) {
      setSearchParams({ q: debouncedQuery.trim() });
      setSearchQuery(debouncedQuery.trim());
    } else {
      setSearchParams({});
    }
  }, [debouncedQuery, selectedGenre]); // eslint-disable-line

  const handleSubmit = (val: string) => {
    if (val.trim()) addRecentSearch(val.trim());
  };

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchMovies(debouncedQuery, selectedGenre, next);
  };

  const hasResults = movies.length > 0;
  const showEmpty = !loading && !hasResults && (debouncedQuery || selectedGenre);

  return (
    <div className="page-enter">
      <main className="container-app page-section">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Search size={28} className="text-violet-500" />
            Buscar Películas
          </h1>
          <p className="text-slate-400 text-sm">
            Encuentra cualquier película por título o filtra por género
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={localQuery}
            onChange={setLocalQuery}
            onSubmit={handleSubmit}
            placeholder="Buscar por título..."
            autoFocus
          />
        </div>

        {/* Genre Filter */}
        {genres.length > 0 && (
          <div className="mb-6">
            <GenreFilter
              genres={genres}
              selected={selectedGenre}
              onSelect={setSelectedGenre}
            />
          </div>
        )}

        {/* Recent searches (shown when input is empty) */}
        {!localQuery && recentSearches.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Clock size={14} />
                <span>Búsquedas recientes</span>
              </div>
              <button
                className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1"
                onClick={clearRecentSearches}
              >
                <X size={12} /> Limpiar
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((s) => (
                <button
                  key={s}
                  className="tag hover:border-violet-500/40 hover:text-white transition-colors cursor-pointer"
                  onClick={() => setLocalQuery(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results count */}
        {hasResults && !loading && (
          <p className="text-slate-400 text-sm mb-4">
            {debouncedQuery
              ? `Resultados para "${debouncedQuery}"`
              : 'Películas del género seleccionado'}
            {' '}· <span className="text-violet-400 font-medium">{movies.length} películas</span>
          </p>
        )}

        {/* Grid */}
        {loading && page === 1 && <MovieSkeleton count={12} />}
        {hasResults && <MovieGrid movies={movies} />}

        {/* Load more spinner */}
        {loading && page > 1 && (
          <div className="flex justify-center mt-8">
            <div className="loader" />
          </div>
        )}

        {/* Load more button */}
        {!loading && hasResults && page < totalPages && (
          <div className="flex justify-center mt-10">
            <button className="btn-primary" onClick={loadMore}>
              Cargar más películas
            </button>
          </div>
        )}

        {/* Empty state */}
        {showEmpty && (
          <div className="empty-state">
            <span className="empty-state__icon">🔍</span>
            <p className="empty-state__title">Sin resultados</p>
            <p className="empty-state__desc">
              No encontramos películas para "{debouncedQuery}". Intenta con otro título.
            </p>
          </div>
        )}

        {/* Initial state (no query, no genre) */}
        {!loading && !localQuery && !selectedGenre && (
          <div className="empty-state">
            <span className="empty-state__icon">🎬</span>
            <p className="empty-state__title">Empieza a buscar</p>
            <p className="empty-state__desc">
              Escribe el nombre de una película o selecciona un género para explorar.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};
