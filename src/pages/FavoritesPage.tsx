import { Heart, Search, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';
import { MovieGrid } from '../components/movies/MovieGrid';

export const FavoritesPage = () => {
  const { favorites, clearFavorites } = useMovieStore();
  const navigate = useNavigate();

  return (
    <div className="page-enter">
      <main className="container-app page-section">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
              <Heart size={28} className="text-red-400" />
              Mis Favoritas
            </h1>
            <p className="text-slate-400 text-sm">
              {favorites.length === 0
                ? 'Aún no tienes películas guardadas'
                : `${favorites.length} película${favorites.length > 1 ? 's' : ''} guardada${favorites.length > 1 ? 's' : ''}`}
            </p>
          </div>

          {favorites.length > 0 && (
            <button
              className="btn-ghost text-red-400 hover:text-red-300 hover:bg-red-400/10"
              onClick={() => {
                if (confirm('¿Eliminar todas las películas de favoritos?')) {
                  clearFavorites();
                }
              }}
            >
              <Trash2 size={16} />
              Limpiar todo
            </button>
          )}
        </div>

        {/* Empty state */}
        {favorites.length === 0 && (
          <div className="empty-state">
            <span className="empty-state__icon">💔</span>
            <p className="empty-state__title">Sin favoritos aún</p>
            <p className="empty-state__desc">
              Explora películas y haz clic en ❤️ para guardarlas aquí.
              ¡Persisten aunque cierres el navegador!
            </p>
            <button className="btn-primary mt-4" onClick={() => navigate('/')}>
              <Search size={16} />
              Explorar películas
            </button>
          </div>
        )}

        {/* Favorites grid */}
        {favorites.length > 0 && <MovieGrid movies={favorites} />}
      </main>
    </div>
  );
};
