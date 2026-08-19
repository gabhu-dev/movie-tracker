import { useNavigate } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-enter flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
      <div className="text-8xl mb-6 animate-bounce">🎬</div>
      <h1 className="text-6xl font-display font-bold text-gold-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-3">Página no encontrada</h2>
      <p className="text-slate-400 max-w-sm mb-8">
        La página que buscas no existe. Quizás fue al corte de edición 🎞️
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <button className="btn-primary" onClick={() => navigate('/')}>
          <Home size={16} />
          Ir al inicio
        </button>
        <button className="btn-ghost" onClick={() => navigate('/search')}>
          <Search size={16} />
          Buscar películas
        </button>
      </div>
    </div>
  );
};
