import React, { useEffect, useState } from 'react';
import { tmdb } from '../utils/tmdb';
import { Movie, Genre } from '../utils/types';
import { MovieGrid } from '../components/MovieGrid';
import { FilterSidebar } from '../components/FilterSidebar';
import { Filter } from 'lucide-react';
export function DiscoverPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [genreList, movieList] = await Promise.all([tmdb.getGenres(), tmdb.discoverMovies(selectedGenre || undefined)]);
        setGenres(genreList);
        setMovies(movieList);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedGenre]);
  return <div className="min-h-screen bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-serif font-bold text-white">
            Discover Movies
          </h1>
          <button onClick={() => setMobileFiltersOpen(true)} className="md:hidden flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] rounded-lg text-white">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          <FilterSidebar genres={genres} selectedGenre={selectedGenre} onSelectGenre={setSelectedGenre} isOpen={mobileFiltersOpen} onClose={() => setMobileFiltersOpen(false)} />

          <div className="flex-1">
            <MovieGrid movies={movies} loading={loading} />
          </div>
        </div>
      </div>
    </div>;
}