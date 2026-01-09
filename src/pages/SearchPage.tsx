import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { tmdb } from '../utils/tmdb';
import { Movie } from '../utils/types';
import { MovieGrid } from '../components/MovieGrid';
export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const search = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const results = await tmdb.searchMovies(query);
        setMovies(results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    search();
  }, [query]);
  return <div className="min-h-screen bg-[#0f0f0f] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-white mb-8">
          Search Results for "{query}"
        </h1>
        <MovieGrid movies={movies} loading={loading} />
      </div>
    </div>;
}