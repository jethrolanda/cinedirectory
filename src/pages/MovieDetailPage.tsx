import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { tmdb } from '../utils/tmdb';
import { MovieDetails } from '../utils/types';
import { MovieHero } from '../components/MovieHero';
import { CastList } from '../components/CastList';
import { StreamingLinks } from '../components/StreamingLinks';
import { AdPlacement } from '../components/AdPlacement';
import { MovieGrid } from '../components/MovieGrid';
export function MovieDetailPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [similar, setSimilar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const [details, similarMovies] = await Promise.all([tmdb.getMovieDetails(parseInt(id)), tmdb.getTrending() // Mock similar movies using trending
        ]);
        setMovie(details);
        setSimilar(similarMovies.slice(0, 4));
      } catch (error) {
        console.error('Failed to fetch details', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);
  if (loading || !movie) {
    return <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-[#d4af37]">
        Loading...
      </div>;
  }
  return <div className="min-h-screen bg-[#0f0f0f]">
      <MovieHero movie={movie} detailed />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-serif font-bold text-white mb-4">
                Synopsis
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {movie.overview}
              </p>
            </section>

            <section>
              <div className="flex flex-wrap gap-2 mb-8">
                {movie.genres.map(g => <span key={g.id} className="px-3 py-1 rounded-full border border-[#333] text-sm text-gray-400">
                    {g.name}
                  </span>)}
              </div>
              <CastList cast={movie.credits.cast} />
            </section>

            <AdPlacement format="banner" className="my-8" />

            <MovieGrid title="Similar Movies" movies={similar} />
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <StreamingLinks title={movie.title} />
            <AdPlacement format="rectangle" />

            <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333]">
              <h3 className="text-lg font-serif font-bold text-white mb-4">
                Information
              </h3>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-gray-500">Original Title</dt>
                  <dd className="text-gray-200 font-medium">{movie.title}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Status</dt>
                  <dd className="text-gray-200 font-medium">Released</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Release Date</dt>
                  <dd className="text-gray-200 font-medium">
                    {movie.release_date}
                  </dd>
                </div>
                <div>
                  <dt className="text-gray-500">Language</dt>
                  <dd className="text-gray-200 font-medium">English</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </main>
    </div>;
}