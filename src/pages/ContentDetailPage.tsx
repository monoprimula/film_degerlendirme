import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Users, Tag } from 'lucide-react';
import { Content } from '../data/sampleData';
import FavoriteButton from '../components/FavoriteButton';
import CommentSection from '../components/CommentSection';

interface ContentDetailPageProps {
  contents: Content[];
}

const ContentDetailPage: React.FC<ContentDetailPageProps> = ({ contents }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [content, setContent] = useState<Content | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundContent = contents.find(c => c.id === id);
      if (foundContent) {
        setContent(foundContent);
        document.title = `${foundContent.title} - CineVerse`;
      }
      setIsLoading(false);
    }
  }, [id, contents]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-background-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center bg-background-dark">
        <h2 className="text-2xl font-bold text-text-primary mb-4">İçerik Bulunamadı</h2>
        <p className="text-text-secondary mb-8">Aradığınız içerik mevcut değil veya kaldırılmış olabilir.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200"
        >
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return (
    <div className="mb-12 bg-background-dark">
      <div 
        className="relative h-96 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(30, 41, 59, 0.5), rgba(30, 41, 59, 0.9)), url(${content.backdropUrl})` 
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full flex flex-col justify-end">
          <button 
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 bg-background-light bg-opacity-50 text-text-primary p-2 rounded-full hover:bg-opacity-70 transition-all"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="flex flex-col md:flex-row md:items-end">
            <img 
              src={content.posterUrl} 
              alt={content.title}
              className="w-48 h-72 object-cover rounded-card shadow-card hidden md:block border-2 border-primary-500"
            />
            <div className="md:ml-8">
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded-md">
                  {content.type === 'movie' ? 'Film' : 'Dizi'}
                </span>
                {content.genre.map((genre, index) => (
                  <span key={index} className="bg-background-light text-text-secondary text-xs px-2 py-1 rounded-md">
                    {genre}
                  </span>
                ))}
              </div>
              <h1 className="text-4xl font-bold text-text-primary mb-2">{content.title}</h1>
              <div className="flex items-center mb-4">
                <div className="flex items-center mr-4">
                  <Star className="h-5 w-5 text-primary-500 mr-1" />
                  <span className="text-text-primary">{content.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center text-text-secondary">
                  <Calendar className="h-5 w-5 mr-1" />
                  <span>{content.releaseYear}</span>
                </div>
                <div className="ml-4">
                  <FavoriteButton contentId={content.id} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-background-card rounded-card p-6 border border-background-light shadow-card">
              <h2 className="text-xl font-semibold text-text-primary mb-4 border-b border-primary-700/30 pb-2">Genel Bakış</h2>
              <p className="text-text-secondary">{content.plot}</p>
              
              <h3 className="text-lg font-semibold text-text-primary mt-6 mb-4 flex items-center border-b border-primary-700/30 pb-2">
                <Users className="mr-2 h-5 w-5 text-primary-500" />
                Oyuncular
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {content.cast.map((person, index) => (
                  <div key={index} className="flex items-center space-x-3 hover:bg-background-light p-2 rounded-md transition-colors">
                    <img 
                      src={person.profileImg} 
                      alt={person.name}
                      className="w-12 h-12 rounded-full object-cover border border-primary-500"
                    />
                    <div>
                      <p className="text-text-primary font-medium text-sm">{person.name}</p>
                      <p className="text-text-secondary text-xs">{person.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <CommentSection comments={content.comments} />
          </div>

          <div>
            <div className="bg-background-card rounded-card p-6 mb-6 border border-background-light shadow-card">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center border-b border-primary-700/30 pb-2">
                <Tag className="mr-2 h-5 w-5 text-primary-500" />
                Detaylar
              </h3>
              <div className="space-y-3">
                <div className="hover:bg-background-light p-2 rounded-md transition-colors">
                  <p className="text-text-secondary text-sm">Tür</p>
                  <p className="text-text-primary">{content.type === 'movie' ? 'Film' : 'Dizi'}</p>
                </div>
                <div className="hover:bg-background-light p-2 rounded-md transition-colors">
                  <p className="text-text-secondary text-sm">Yayın Yılı</p>
                  <p className="text-text-primary">{content.releaseYear}</p>
                </div>
                <div className="hover:bg-background-light p-2 rounded-md transition-colors">
                  <p className="text-text-secondary text-sm">Türler</p>
                  <p className="text-text-primary">{content.genre.join(', ')}</p>
                </div>
                <div className="hover:bg-background-light p-2 rounded-md transition-colors">
                  <p className="text-text-secondary text-sm">Puan</p>
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-primary-500 mr-1" />
                    <p className="text-text-primary">{content.rating.toFixed(1)}/10</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background-card rounded-card p-6 border border-background-light shadow-card">
              <h3 className="text-lg font-semibold text-text-primary mb-4 border-b border-primary-700/30 pb-2">Fragman</h3>
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  src={content.trailerUrl}
                  className="absolute top-0 left-0 w-full h-full rounded-md border border-background-light"
                  title={`${content.title} Fragmanı`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDetailPage;
