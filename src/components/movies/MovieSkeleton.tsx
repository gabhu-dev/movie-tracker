interface MovieSkeletonProps {
  count?: number;
}

const SkeletonCard = () => (
  <div className="skeleton">
    <div className="skeleton__poster" />
    <div className="skeleton__info">
      <div className="skeleton__line skeleton__line--full" />
      <div className="skeleton__line skeleton__line--medium" />
      <div className="skeleton__line skeleton__line--short" />
    </div>
  </div>
);

export const MovieSkeleton = ({ count = 12 }: MovieSkeletonProps) => (
  <div className="movie-grid">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);
