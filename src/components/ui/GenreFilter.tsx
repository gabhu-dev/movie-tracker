import type { Genre } from '../../types/movie';

interface GenreFilterProps {
  genres: Genre[];
  selected: number | null;
  onSelect: (id: number | null) => void;
}

export const GenreFilter = ({ genres, selected, onSelect }: GenreFilterProps) => {
  return (
    <div className="genre-filter" role="group" aria-label="Filtrar por género">
      <button
        className={`genre-filter__chip ${selected === null ? 'genre-filter__chip--active' : ''}`}
        onClick={() => onSelect(null)}
      >
        Todos
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          className={`genre-filter__chip ${selected === genre.id ? 'genre-filter__chip--active' : ''}`}
          onClick={() => onSelect(genre.id === selected ? null : genre.id)}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
};
