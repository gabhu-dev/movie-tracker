import { Film } from 'lucide-react';

export const Footer = () => (
  <footer className="mt-auto border-t border-white/5 py-8">
    <div className="container-app">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
        <div className="flex items-center gap-2">
          <Film size={16} className="text-violet-500" />
          <span className="font-display text-slate-300">CineScope</span>
          <span>— Portafolio Project</span>
        </div>
        <div className="flex items-center gap-1">
          <span>Datos por</span>
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-500 hover:text-gold-400 transition-colors font-medium"
          >
            TMDB
          </a>
        </div>
        <p className="text-xs">
          Hecho con React · Zustand · React Router · Tailwind · SASS
        </p>
      </div>
    </div>
  </footer>
);
