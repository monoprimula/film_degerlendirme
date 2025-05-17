import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ContentCard from '../components/ContentCard';
import { Content } from '../data/sampleData';
import { Search, Filter } from 'lucide-react';

interface SearchPageProps {
  contents: Content[];
}

const SearchPage: React.FC<SearchPageProps> = ({ contents }) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filteredContents, setFilteredContents] = useState<Content[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'movie' | 'tvshow'>('all');

  useEffect(() => {
    if (!query) {
      setFilteredContents([]);
      return;
    }

    const lowercaseQuery = query.toLowerCase();
    const filtered = contents.filter(content => 
      content.title.toLowerCase().includes(lowercaseQuery) ||
      content.plot.toLowerCase().includes(lowercaseQuery) ||
      content.genre.some(g => g.toLowerCase().includes(lowercaseQuery))
    );

    if (activeFilter !== 'all') {
      setFilteredContents(filtered.filter(content => content.type === activeFilter));
    } else {
      setFilteredContents(filtered);
    }
  }, [query, contents, activeFilter]);

  const handleFilterChange = (filter: 'all' | 'movie' | 'tvshow') => {
    setActiveFilter(filter);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center mb-6">
        <Search className="h-6 w-6 text-red-500 mr-2" />
        <h2 className="text-2xl font-bold text-white">
          {query ? `"${query}" için Arama Sonuçları` : 'Arama Sonuçları'}
        </h2>
      </div>

      <div className="flex items-center mb-6 space-x-2">
        <Filter className="h-5 w-5 text-gray-400 mr-1" />
        <div className="flex bg-gray-800 rounded-lg p-1">
          <button
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              activeFilter === 'all' 
                ? 'bg-red-600 text-white' 
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={() => handleFilterChange('all')}
          >
            Tümü
          </button>
          <button
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              activeFilter === 'movie' 
                ? 'bg-red-600 text-white' 
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={() => handleFilterChange('movie')}
          >
            Filmler
          </button>
          <button
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              activeFilter === 'tvshow' 
                ? 'bg-red-600 text-white' 
                : 'text-gray-300 hover:text-white'
            }`}
            onClick={() => handleFilterChange('tvshow')}
          >
            Diziler
          </button>
        </div>
      </div>

      {filteredContents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredContents.map(content => (
            <ContentCard key={content.id} content={content} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">
            {query 
              ? "Sonuç bulunamadı. Farklı bir arama terimi deneyin." 
              : "Film ve Dizi bulmak için bir arama terimi girin."}
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
