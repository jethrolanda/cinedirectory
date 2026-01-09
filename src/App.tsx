import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { SearchPage } from './pages/SearchPage';
export function App() {
  return <Router>
      <div className="min-h-screen bg-[#0f0f0f] text-[#e5e5e5] font-sans selection:bg-[#d4af37] selection:text-black">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>

        <footer className="bg-[#1a1a1a] border-t border-[#333] py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
            <p className="mb-4">
              &copy; {new Date().getFullYear()} CineDirectory. All rights
              reserved.
            </p>
            <p>
              Data provided by TMDB. This product uses the TMDB API but is not
              endorsed or certified by TMDB.
            </p>
          </div>
        </footer>
      </div>
    </Router>;
}