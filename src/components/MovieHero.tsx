import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Movie } from '../utils/types';
import { Star, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
interface MovieHeroProps {
  movie: Movie;
  detailed?: boolean;
}
export function MovieHero({
  movie,
  detailed = false
}: MovieHeroProps) {
  const {
    scrollY
  } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  return <div className="relative h-[70vh] w-full overflow-hidden">
      <motion.div style={{
      y
    }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f] via-[#0f0f0f]/40 to-transparent z-10" />
        {movie.backdrop_path && <img src={movie.backdrop_path} alt={movie.title} className="w-full h-full object-cover" />}
      </motion.div>

      <motion.div style={{
      opacity
    }} className="absolute inset-0 z-20 flex items-end pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-4">
            {movie.tagline && <p className="text-[#d4af37] font-medium tracking-wide uppercase text-sm">
                {movie.tagline}
              </p>}
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
              {movie.title}
            </h1>

            <div className="flex items-center gap-6 text-gray-300 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-[#d4af37] fill-current" />
                <span className="font-semibold text-white">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(movie.release_date).getFullYear()}</span>
              </div>
              {movie.runtime && <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>
                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </span>
                </div>}
            </div>

            <p className="text-gray-300 text-lg leading-relaxed line-clamp-3 md:line-clamp-none max-w-2xl">
              {movie.overview}
            </p>

            {!detailed && <div className="pt-4">
                <Link to={`/movie/${movie.id}`} className="inline-flex items-center px-8 py-3 bg-[#d4af37] text-black font-bold rounded hover:bg-[#e5c158] transition-colors">
                  View Details
                </Link>
              </div>}
          </div>
        </div>
      </motion.div>
    </div>;
}