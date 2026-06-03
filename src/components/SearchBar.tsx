import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  focusOnMount?: boolean;
}

export default function SearchBar({ onSearch, placeholder = 'Search articles...', focusOnMount = false }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusOnMount && inputRef.current) {
      inputRef.current.focus();
    }
  }, [focusOnMount]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="relative w-full max-w-xl mx-auto flex items-center">
      <label htmlFor="article-search" className="sr-only">
        Search articles
      </label>
      <div className="absolute left-4 text-stone-400 pointer-events-none">
        <Search className="w-5 h-5" />
      </div>
      <input
        id="article-search"
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full pl-12 pr-12 py-3.5 bg-white border border-stone-200 text-stone-900 rounded-2xl shadow-sm placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-transparent transition-all font-sans text-sm"
      />
      {query && (
        <button
          id="clear-search-btn"
          onClick={handleClear}
          className="absolute right-4 p-1 text-stone-400 hover:text-stone-700 focus:outline-none focus:ring-2 focus:ring-teal-700 rounded-full transition-colors"
          aria-label="Clear search queries"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
