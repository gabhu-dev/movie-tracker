import { Star } from 'lucide-react';

interface RatingBadgeProps {
  rating: number;
  size?: 'sm' | 'md';
}

const getRatingClass = (rating: number): string => {
  if (rating >= 7) return 'rating-badge--high';
  if (rating >= 5) return 'rating-badge--mid';
  return 'rating-badge--low';
};

export const RatingBadge = ({ rating, size = 'md' }: RatingBadgeProps) => {
  const cls = getRatingClass(rating);
  const fontSize = size === 'sm' ? 'text-[10px]' : 'text-xs';

  return (
    <span className={`rating-badge ${cls} ${fontSize}`}>
      <Star size={10} fill="currentColor" />
      {rating.toFixed(1)}
    </span>
  );
};
