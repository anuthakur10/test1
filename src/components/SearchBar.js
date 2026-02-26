'use client';

import { useState } from 'react';
import { SearchLine } from '@phyoofficial/phyo-icon-library';

export default function SearchBar({ onSearch, placeholder = 'Search influencers...', className = '', defaultValue = '' }) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`}>
      <div className="relative flex-1">
        <SearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent text-gray-900 placeholder-gray-400 bg-white text-sm"
        />
      </div>
      <button
        type="submit"
        className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium transition-colors whitespace-nowrap text-sm"
      >
        Search
      </button>
    </form>
  );
}
