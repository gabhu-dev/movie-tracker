import { useNavigate } from 'react-router-dom';
import { Heart, HeartOff, Eye } from 'lucide-react';
import type { Movie } from '../../types/movie';
import { getPosterUrl } from '../../api/tmdb';
import { useMovieStore } from '../../store/useMovieStore';
import { RatingBadge } from '../ui/RatingBadge';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const navigate = useNavigate();
  const { addFavorite, removeFavorite, isFavorite } = useMovieStore();
  const favorite = isFavorite(movie.id);

  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
  const posterUrl = getPosterUrl(movie.poster_path, 'w342');

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <article
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/movie/${movie.id}`)}
      aria-label={`Ver detalles de ${movie.title}`}
    >
      {/* Poster */}
      <div className="movie-card__poster-wrap">
        <img
          src={posterUrl}
          alt={`Poster de ${movie.title}`}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/342x513/1c1f35/475569?text=No+Image';
          }}
        />

        {/* Overlay on hover */}
        <div className="movie-card__overlay">
          <Eye size={28} className="text-white opacity-90" />
          <span className="text-white text-xs font-medium opacity-90">Ver detalle</span>
        </div>

        {/* Favorite button (top right) */}
        <button
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center
            transition-all duration-200 z-10 
            ${favorite
              ? 'bg-red-500/80 hover:bg-red-600/90 text-white'
              : 'bg-black/50 hover:bg-black/70 text-white/70 hover:text-white'
            }`}
          onClick={handleToggleFavorite}
          aria-label={favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          {favorite ? <HeartOff size={14} /> : <Heart size={14} />}
        </button>

        {/* Rating (top left) */}
        {movie.vote_average > 0 && (
          <div className="absolute top-2 left-2 z-10">
            <RatingBadge rating={movie.vote_average} size="sm" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span className="movie-card__year">{year}</span>
        </div>
      </div>
    </article>
  );
};
