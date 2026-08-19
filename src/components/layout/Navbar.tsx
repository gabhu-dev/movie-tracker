import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Heart, Search, TrendingUp, Menu, X } from 'lucide-react';
import { SearchBar } from '../ui/SearchBar';
import { useMovieStore } from '../../store/useMovieStore';

export const Navbar = () => {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, addRecentSearch, favorites } = useMovieStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (val: string) => {
    setSearchQuery(val);
    if (val.trim()) {
      addRecentSearch(val.trim());
      navigate(`/search?q=${encodeURIComponent(val.trim())}`);
    }
  };

  const handleChange = (val: string) => {
    setSearchQuery(val);
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Navegación principal">
      <div className="navbar__inner">
        {/* Logo */}
        <NavLink to="/" className="navbar__logo" aria-label="CineScope - Inicio">
          🎬 CineScope
        </NavLink>

        {/* Desktop search */}
        <div className="navbar__search">
          <SearchBar
            value={searchQuery}
            onChange={handleChange}
            onSubmit={handleSearch}
            placeholder="Buscar películas..."
          />
        </div>

        {/* Desktop nav links */}
        <div className="navbar__nav hidden md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'active' : ''}`
            }
            end
          >
            <TrendingUp size={16} />
            Trending
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'active' : ''}`
            }
          >
            <Search size={16} />
            Buscar
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'active' : ''}`
            }
          >
            <Heart size={16} />
            Favoritos
            {favorites.length > 0 && (
              <span className="ml-1 bg-gold-500 text-navy-900 text-[10px] font-bold 
                px-1.5 py-0.5 rounded-full leading-none">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden btn-ghost p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menú"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 px-4 py-4 space-y-3 bg-navy-900/95 backdrop-blur-sm">
          {/* Mobile search */}
          <SearchBar
            value={searchQuery}
            onChange={handleChange}
            onSubmit={(val) => { handleSearch(val); setMobileOpen(false); }}
            placeholder="Buscar películas..."
          />
          {/* Mobile links */}
          <div className="flex flex-col gap-1 pt-2">
            {[
              { to: '/', label: 'Trending', icon: <TrendingUp size={16} />, end: true },
              { to: '/search', label: 'Buscar', icon: <Search size={16} /> },
              { to: '/favorites', label: `Favoritos (${favorites.length})`, icon: <Heart size={16} /> },
            ].map(({ to, label, icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                {icon}
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
