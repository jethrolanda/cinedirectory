import React, { lazy } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Movie } from '../utils/types';
interface MovieCardProps {
  movie: Movie;
  priority?: boolean;
}
export function MovieCard({
  movie,
  priority = false
}: MovieCardProps) {
  return <motion.div whileHover={{
    y: -8,
    scale: 1.02
  }} transition={{
    type: 'spring',
    stiffness: 300,
    damping: 20
  }} className="group relative flex flex-col">
      <Link to={`/movie/${movie.id}`} className="block w-full aspect-[2/3] overflow-hidden rounded-lg bg-[#1a1a1a] shadow-lg relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

        {movie.poster_path ? <img src={movie.poster_path} alt={movie.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading={priority ? 'eager' : 'lazy'} /> : <div className="w-full h-full flex items-center justify-center bg-[#222] text-gray-600">
            No Image
          </div>}

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
          <button className="w-full py-2 bg-[#d4af37] text-black font-semibold text-sm rounded shadow-lg hover:bg-[#e5c158] transition-colors">
            View Details
          </button>
        </div>
      </Link>

      <div className="mt-3 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-200 truncate pr-2 group-hover:text-[#d4af37] transition-colors">
            {movie.title}
          </h3>
          <div className="flex items-center text-[#d4af37] text-xs font-semibold shrink-0">
            <Star className="w-3 h-3 fill-current mr-1" />
            {movie.vote_average.toFixed(1)}
          </div>
        </div>
        <p className="text-xs text-gray-500">
          {new Date(movie.release_date).getFullYear()}
        </p>
      </div>
    </motion.div>;
}