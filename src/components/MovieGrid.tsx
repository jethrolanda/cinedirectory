import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { Movie } from '../utils/types';
import { MovieCard } from './MovieCard';
interface MovieGridProps {
  movies: Movie[];
  title?: string;
  loading?: boolean;
}
export function MovieGrid({
  movies,
  title,
  loading = false
}: MovieGridProps) {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  if (loading) {
    return <div className="space-y-6">
        {title && <div className="h-8 w-48 bg-[#1a1a1a] rounded animate-pulse" />}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[...Array(12)].map((_, i) => <div key={i} className="aspect-[2/3] bg-[#1a1a1a] rounded-lg animate-pulse" />)}
        </div>
      </div>;
  }
  if (movies.length === 0) {
    return <div className="text-center py-20">
        <p className="text-gray-500 text-lg">
          No movies found matching your criteria.
        </p>
      </div>;
  }
  return <section className="space-y-6">
      {title && <h2 className="text-2xl font-serif font-bold text-white border-l-4 border-[#d4af37] pl-4">
          {title}
        </h2>}

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {movies.map(movie => <motion.div key={movie.id} variants={item}>
            <MovieCard movie={movie} />
          </motion.div>)}
      </motion.div>
    </section>;
}