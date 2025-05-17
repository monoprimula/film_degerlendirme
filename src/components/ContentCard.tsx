import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { Content } from '../data/sampleData';
import FavoriteButton from './FavoriteButton';

interface ContentCardProps {
  content: Content;
}

const ContentCard: React.FC<ContentCardProps> = ({ content }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] group">
      <Link to={`/content/${content.id}`}>
        <div className="relative h-80 overflow-hidden">
          <img 
            src={content.posterUrl} 
            alt={content.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
            <h3 className="text-xl font-bold text-white truncate">{content.title}</h3>
            <div className="flex items-center text-sm text-gray-300 mt-1">
              <div className="flex items-center mr-3">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span>{content.rating.toFixed(1)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-gray-400 mr-1" />
                <span>{content.releaseYear}</span>
              </div>
            </div>
          </div>
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded-md">
            {content.type === 'movie' ? 'Film' : 'Dizi'}
          </div>
        </div>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400 flex flex-wrap">
            {content.genre.map((genre, index) => (
              <span key={index} className="mr-2 mb-1 bg-gray-700 px-2 py-1 rounded-md">
                {genre}
              </span>
            ))}
          </div>
          <FavoriteButton contentId={content.id} />
        </div>
        <p className="text-gray-300 mt-2 text-sm line-clamp-2">{content.plot}</p>
      </div>
    </div>
  );
};

export default ContentCard;
