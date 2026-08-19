import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Flame } from 'lucide-react';
import { getTrending } from '../api/tmdb';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies/MovieGrid';
import { MovieSkeleton } from '../components/movies/MovieSkeleton';
import { SearchBar } from '../components/ui/SearchBar';
import { GenreFilter } from '../components/ui/GenreFilter';
import { useMovieStore } from '../store/useMovieStore';
import { useGenres } from '../hooks/useGenres';

export const HomePage = () => {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, addRecentSearch, selectedGenre, setSelectedGenre } = useMovieStore();
  const { genres } = useGenres();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getTrending()
      .then((res) => setMovies(res.results))
      .catch(() => setError('No se pudieron cargar las películas.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (val: string) => {
    if (!val.trim()) return;
    setSearchQuery(val);
    addRecentSearch(val.trim());
    navigate(`/search?q=${encodeURIComponent(val.trim())}`);
  };

  const filteredMovies = selectedGenre
    ? movies.filter((m) => m.genre_ids.includes(selectedGenre))
    : movies;

  return (
    <div className="page-enter">
      {/* ---- Hero ---- */}
      <section className="hero">
        <div className="hero__bg" aria-hidden />
        <h1 className="hero__title">Descubre el Cine</h1>
        <p className="hero__subtitle">
          Explora miles de películas, guarda tus favoritas y encuentra tu próxima gran película.
        </p>
        <div className="hero__search">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={handleSearch}
            placeholder="Buscar una película..."
            autoFocus
          />
        </div>
      </section>

      {/* ---- Content ---- */}
      <main className="container-app page-section">
        {/* Section heading */}
        <div className="section-heading mb-6">
          <Flame size={22} className="text-gold-500" />
          <h2 className="section-heading__title">Trending esta semana</h2>
          <div className="section-heading__accent" />
        </div>

        {/* Genre filter */}
        {genres.length > 0 && (
          <div className="mb-6">
            <GenreFilter
              genres={genres}
              selected={selectedGenre}
              onSelect={setSelectedGenre}
            />
          </div>
        )}

        {/* Movies */}
        {loading && <MovieSkeleton count={12} />}

        {error && (
          <div className="empty-state">
            <span className="empty-state__icon">⚠️</span>
            <p className="empty-state__title">{error}</p>
          </div>
        )}

        {!loading && !error && filteredMovies.length === 0 && (
          <div className="empty-state">
            <span className="empty-state__icon">🎭</span>
            <p className="empty-state__title">Sin resultados para este género</p>
            <p className="empty-state__desc">Prueba seleccionando otro género.</p>
          </div>
        )}

        {!loading && !error && filteredMovies.length > 0 && (
          <MovieGrid movies={filteredMovies} />
        )}
      </main>
    </div>
  );
};
