import React from 'react';
import { Genre } from '../utils/types';
import { X } from 'lucide-react';
interface FilterSidebarProps {
  genres: Genre[];
  selectedGenre: number | null;
  onSelectGenre: (id: number | null) => void;
  isOpen?: boolean;
  onClose?: () => void;
}
export function FilterSidebar({
  genres,
  selectedGenre,
  onSelectGenre,
  isOpen,
  onClose
}: FilterSidebarProps) {
  return <aside className={`
      fixed inset-y-0 left-0 z-40 w-64 bg-[#1a1a1a] transform transition-transform duration-300 ease-in-out border-r border-[#333] p-6 overflow-y-auto
      md:relative md:translate-x-0 md:bg-transparent md:border-none md:p-0 md:w-64 md:block
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex items-center justify-between md:hidden mb-6">
        <h2 className="text-xl font-serif font-bold text-white">Filters</h2>
        <button onClick={onClose} className="p-2 text-gray-400 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider mb-4">
            Genres
          </h3>
          <div className="space-y-2">
            <button onClick={() => onSelectGenre(null)} className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedGenre === null ? 'bg-[#d4af37] text-black font-medium' : 'text-gray-400 hover:text-white hover:bg-[#222]'}`}>
              All Genres
            </button>
            {genres.map(genre => <button key={genre.id} onClick={() => onSelectGenre(genre.id)} className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedGenre === genre.id ? 'bg-[#d4af37] text-black font-medium' : 'text-gray-400 hover:text-white hover:bg-[#222]'}`}>
                {genre.name}
              </button>)}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider mb-4">
            Sort By
          </h3>
          <select className="w-full bg-[#222] border border-[#333] text-gray-300 text-sm rounded-md px-3 py-2 focus:outline-none focus:border-[#d4af37]">
            <option>Popularity Descending</option>
            <option>Rating Descending</option>
            <option>Release Date Descending</option>
            <option>Title (A-Z)</option>
          </select>
        </div>
      </div>
    </aside>;
}