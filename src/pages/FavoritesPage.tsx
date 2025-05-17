import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ContentCard from '../components/ContentCard';
import { Heart } from 'lucide-react';
import { Content } from '../data/sampleData';
import { getFavoriteContents } from '../utils/favorites';

interface FavoritesPageProps {
  contents: Content[];
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ contents }) => {
  const [favorites, setFavorites] = useState<Content[]>([]);

  useEffect(() => {
    const favoriteContents = getFavoriteContents(contents);
    setFavorites(favoriteContents);

    // Başka bir sekmede favoriler değişirse güncelle
    const handleStorageChange = () => {
      const updatedFavorites = getFavoriteContents(contents);
      setFavorites(updatedFavorites);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [contents]);

  // Aynı sekmede favori değişikliğini dinle
  useEffect(() => {
    const handleFavoriteChange = () => {
      const updatedFavorites = getFavoriteContents(contents);
      setFavorites(updatedFavorites);
    };

    document.addEventListener('favoritesChanged', handleFavoriteChange);
    return () => {
      document.removeEventListener('favoritesChanged', handleFavoriteChange);
    };
  }, [contents]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center mb-6">
        <Heart className="h-6 w-6 text-red-500 mr-2" />
        <h2 className="text-2xl font-bold text-white">Favorilerim</h2>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map(content => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <Heart className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Henüz favori yok</h3>
          <p className="text-gray-400 mb-6">Favorilerinize henüz film veya dizi eklemediniz.</p>
          <Link 
            to="/"
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200"
          >
            İçeriklere Göz At
          </Link>
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
