import React from 'react';
import { Cast } from '../utils/types';
import { User } from 'lucide-react';
interface CastListProps {
  cast: Cast[];
}
export function CastList({
  cast
}: CastListProps) {
  if (!cast || cast.length === 0) return null;
  return <div className="space-y-4">
      <h3 className="text-lg font-serif font-bold text-white">Top Cast</h3>
      <div className="flex overflow-x-auto pb-6 gap-4 scrollbar-thin scrollbar-thumb-[#333] scrollbar-track-transparent">
        {cast.map(person => <div key={person.id} className="flex-none w-32 group">
            <div className="aspect-square rounded-full overflow-hidden bg-[#1a1a1a] mb-3 border-2 border-transparent group-hover:border-[#d4af37] transition-colors">
              {person.profile_path ? <img src={`https://image.tmdb.org/t/p/w185${person.profile_path}`} alt={person.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-600">
                  <User className="w-8 h-8" />
                </div>}
            </div>
            <p className="text-sm font-medium text-gray-200 text-center truncate">
              {person.name}
            </p>
            <p className="text-xs text-gray-500 text-center truncate">
              {person.character}
            </p>
          </div>)}
      </div>
    </div>;
}