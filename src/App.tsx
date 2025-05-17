import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import ContentDetailPage from './pages/ContentDetailPage';
import FavoritesPage from './pages/FavoritesPage';
import sampleData from './data/sampleData';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage contents={sampleData} />} />
            <Route path="/search" element={<SearchPage contents={sampleData} />} />
            <Route path="/content/:id" element={<ContentDetailPage contents={sampleData} />} />
            <Route path="/favorites" element={<FavoritesPage contents={sampleData} />} />
          </Routes>
        </main>
        <footer className="bg-gray-800 py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 CineVerse. Tüm Hakları Saklıdır.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;