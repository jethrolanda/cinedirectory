import React, { useEffect, useState } from 'react';
import { tmdb } from '../utils/tmdb';
import { Movie } from '../utils/types';
import { MovieHero } from '../components/MovieHero';
import { MovieGrid } from '../components/MovieGrid';
import { AdPlacement } from '../components/AdPlacement';
export function HomePage() {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const movies = await tmdb.getTrending();
        setTrending(movies);
      } catch (error) {
        console.error('Failed to fetch movies', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);
  if (loading) {
    return <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-[#d4af37]">
        Loading...
      </div>;
  }
  const heroMovie = trending[0];
  const trendingList = trending.slice(1);
  return <div className="min-h-screen bg-[#0f0f0f]">
      {heroMovie && <MovieHero movie={heroMovie} />}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <AdPlacement format="banner" />

        <MovieGrid title="Trending Now" movies={trendingList} />

        <AdPlacement format="banner" />

        <MovieGrid title="Critically Acclaimed" movies={trending.slice().reverse()} />
      </main>
    </div>;
}