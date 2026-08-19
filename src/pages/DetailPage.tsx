import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, HeartOff, Clock, Globe, Star, Calendar } from 'lucide-react';
import { getMovieDetail, getMovieCredits, getSimilarMovies, getBackdropUrl, getPosterUrl, getProfileUrl } from '../api/tmdb';
import type { MovieDetail, Credits, Movie } from '../types/movie';
import { useMovieStore } from '../store/useMovieStore';
import { RatingBadge } from '../components/ui/RatingBadge';
import { MovieGrid } from '../components/movies/MovieGrid';
import { MovieSkeleton } from '../components/movies/MovieSkeleton';

export const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addFavorite, removeFavorite, isFavorite } = useMovieStore();

  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const movieId = Number(id);
  const favorite = movie ? isFavorite(movieId) : false;

  useEffect(() => {
    if (!movieId) return;
    setLoading(true);
    setError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    Promise.all([
      getMovieDetail(movieId),
      getMovieCredits(movieId),
      getSimilarMovies(movieId),
    ])
      .then(([detail, creds, sim]) => {
        setMovie(detail);
        setCredits(creds);
        setSimilar((sim.results ?? []).slice(0, 8));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [movieId]);

  const handleToggleFavorite = () => {
    if (!movie) return;
    // Build a Movie-compatible object from MovieDetail
    const movieBase = {
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      poster_path: movie.poster_path,
      backdrop_path: movie.backdrop_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      vote_count: movie.vote_count,
      genre_ids: movie.genres.map((g) => g.id),
      popularity: movie.popularity,
      original_language: movie.original_language,
      adult: movie.adult,
    };
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movieBase);
    }
  };

  if (loading) {
    return (
      <div className="container-app page-section">
        <div className="loader" />
        <MovieSkeleton count={4} />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon">⚠️</span>
        <p className="empty-state__title">Película no encontrada</p>
        <button className="btn-primary mt-4" onClick={() => navigate(-1)}>
          Volver
        </button>
      </div>
    );
  }

  const director = credits?.crew.find((c) => c.job === 'Director');
  const topCast = credits?.cast.slice(0, 8) ?? [];
  const year = movie.release_date?.slice(0, 4) ?? 'N/A';
  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getPosterUrl(movie.poster_path, 'w342');

  return (
    <div className="page-enter">
      {/* Backdrop */}
      {backdropUrl && (
        <div className="detail-backdrop">
          <img
            src={backdropUrl}
            alt={`Backdrop de ${movie.title}`}
            className="detail-backdrop__img"
          />
          <div className="detail-backdrop__gradient" />
        </div>
      )}

      <main className="container-app" style={{ marginTop: backdropUrl ? '-180px' : '0', position: 'relative' }}>
        {/* Back button */}
        <button
          className="btn-ghost mb-6 -ml-2"
          onClick={() => navigate(-1)}
          aria-label="Volver"
        >
          <ArrowLeft size={18} />
          Volver
        </button>

        {/* Movie header */}
        <div className="flex flex-col md:flex-row gap-8 mb-10">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={posterUrl}
              alt={`Poster de ${movie.title}`}
              className="w-52 rounded-2xl shadow-card border border-white/10 mx-auto md:mx-0"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/208x312/1c1f35/475569?text=No+Image';
              }}
            />
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="text-slate-400 italic text-lg mb-4">"{movie.tagline}"</p>
            )}

            {/* Metadata row */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <RatingBadge rating={movie.vote_average} />
              <span className="text-slate-400 text-sm flex items-center gap-1">
                <Calendar size={13} /> {year}
              </span>
              {movie.runtime && (
                <span className="text-slate-400 text-sm flex items-center gap-1">
                  <Clock size={13} /> {movie.runtime} min
                </span>
              )}
              {movie.original_language && (
                <span className="text-slate-400 text-sm flex items-center gap-1 uppercase">
                  <Globe size={13} /> {movie.original_language}
                </span>
              )}
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-5">
              {movie.genres.map((g) => (
                <span key={g.id} className="tag">{g.name}</span>
              ))}
            </div>

            {/* Overview */}
            <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl">
              {movie.overview || 'Sin descripción disponible.'}
            </p>

            {/* Director */}
            {director && (
              <p className="text-slate-400 text-sm mb-5">
                <span className="text-slate-500">Director: </span>
                <span className="text-slate-200 font-medium">{director.name}</span>
              </p>
            )}

            {/* Favorite button */}
            <button
              className={`btn-favorite ${favorite ? 'btn-favorite--remove' : 'btn-favorite--add'}`}
              onClick={handleToggleFavorite}
            >
              {favorite ? <HeartOff size={16} /> : <Heart size={16} />}
              {favorite ? 'Quitar de Favoritos' : 'Agregar a Favoritos'}
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 p-4 rounded-2xl bg-navy-800/50 border border-white/5">
          {[
            { label: 'Puntuación', value: `${movie.vote_average.toFixed(1)} / 10` },
            { label: 'Votos', value: movie.vote_count.toLocaleString() },
            { label: 'Popularidad', value: movie.popularity.toFixed(0) },
            { label: 'Estado', value: movie.status || 'N/A' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{label}</p>
              <p className="text-white font-semibold">{value}</p>
            </div>
          ))}
        </div>

        {/* Cast */}
        {topCast.length > 0 && (
          <section className="mb-10">
            <div className="section-heading mb-5">
              <Star size={18} className="text-gold-500" />
              <h2 className="section-heading__title">Reparto principal</h2>
              <div className="section-heading__accent" />
            </div>
            <div className="cast-grid">
              {topCast.map((member) => (
                <div key={member.id} className="cast-grid__card">
                  <img
                    src={getProfileUrl(member.profile_path)}
                    alt={member.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1c1f35&color=a78bfa&size=128`;
                    }}
                  />
                  <p className="text-slate-200 text-xs font-medium">{member.name}</p>
                  <p className="text-slate-500 text-xs">{member.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar movies */}
        {similar.length > 0 && (
          <section className="mb-12">
            <div className="section-heading mb-5">
              <span className="text-gold-500 text-xl">🎭</span>
              <h2 className="section-heading__title">Películas similares</h2>
              <div className="section-heading__accent" />
            </div>
            <MovieGrid movies={similar} />
          </section>
        )}
      </main>
    </div>
  );
};
