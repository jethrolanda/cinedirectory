import React, { useState, Component } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
interface SearchBarProps {
  className?: string;
  placeholder?: string;
}
export function SearchBar({
  className = '',
  placeholder = 'Search movies...'
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };
  return <form onSubmit={handleSubmit} className={`relative group ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-gray-500 group-focus-within:text-[#d4af37] transition-colors" />
      </div>
      <input type="text" value={query} onChange={e => setQuery(e.target.value)} className="block w-full pl-10 pr-3 py-2 border border-[#333] rounded-md leading-5 bg-[#1a1a1a] text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-[#222] focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] sm:text-sm transition-all duration-200" placeholder={placeholder} aria-label="Search movies" />
    </form>;
}