import React from 'react';
import { Film } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SearchBar } from './SearchBar';
export function Header() {
  const location = useLocation();
  const isActive = (path: string) => {
    return location.pathname === path ? 'text-[#d4af37]' : 'text-gray-300 hover:text-white';
  };
  return <header className="sticky top-0 z-50 w-full bg-[#0f0f0f]/95 backdrop-blur-sm border-b border-[#222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-[#1a1a1a] rounded-lg group-hover:bg-[#d4af37] transition-colors duration-300">
                <Film className="h-6 w-6 text-[#d4af37] group-hover:text-black transition-colors duration-300" />
              </div>
              <span className="text-xl font-serif font-bold text-white tracking-tight">
                Cine<span className="text-[#d4af37]">Directory</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/')}`}>
                Home
              </Link>
              <Link to="/discover" className={`text-sm font-medium transition-colors ${isActive('/discover')}`}>
                Discover
              </Link>
              <Link to="/search" className={`text-sm font-medium transition-colors ${isActive('/search')}`}>
                Search
              </Link>
            </nav>
          </div>

          <div className="flex-1 max-w-md hidden sm:block">
            <SearchBar />
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Search Trigger could go here */}
            <div className="w-8 h-8 rounded-full bg-[#1a1a1a] border border-[#333]" />
          </div>
        </div>
      </div>
    </header>;
}