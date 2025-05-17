import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { isFavorite, toggleFavorite } from '../utils/favorites';

interface FavoriteButtonProps {
  contentId: string;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ contentId }) => {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(isFavorite(contentId));
  }, [contentId]);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = toggleFavorite(contentId);
    setIsFav(newState);
  };

  return (
    <button
      onClick={handleToggleFavorite}
      className={`p-2 rounded-full transition-all duration-300 ${
        isFav 
          ? 'bg-red-500 text-white' 
          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
      }`}
      aria-label={isFav ? "Favorilerden kaldır" : "Favorilere ekle"}
    >
      <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} />
    </button>
  );
};

export default FavoriteButton;
