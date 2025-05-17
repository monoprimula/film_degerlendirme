import React from 'react';
import ContentCard from '../components/ContentCard';
import { Content } from '../data/sampleData';
import { Film, Tv } from 'lucide-react';

interface HomePageProps {
  contents: Content[];
}

const HomePage: React.FC<HomePageProps> = ({ contents }) => {
  const movies = contents.filter(content => content.type === 'movie');
  const tvShows = contents.filter(content => content.type === 'tvshow');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="mb-12">
        <div className="flex items-center mb-6">
          <Film className="h-6 w-6 text-red-500 mr-2" />
          <h2 className="text-2xl font-bold text-white">
            {movies.length > 0 ? 'Popüler Filmler' : 'Gösterilecek film bulunamadı'}
          </h2>
        </div>
        {movies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map(movie => (
              <ContentCard key={movie.id} content={movie} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">Henüz film içeriği eklenmedi.</p>
        )}
      </section>

      <section>
        <div className="flex items-center mb-6">
          <Tv className="h-6 w-6 text-red-500 mr-2" />
          <h2 className="text-2xl font-bold text-white">
            {tvShows.length > 0 ? 'Diziler' : 'Gösterilecek dizi bulunamadı'}
          </h2>
        </div>
        {tvShows.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tvShows.map(tvShow => (
              <ContentCard key={tvShow.id} content={tvShow} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">Henüz dizi içeriği eklenmedi.</p>
        )}
      </section>
    </div>
  );
};

export default HomePage;
