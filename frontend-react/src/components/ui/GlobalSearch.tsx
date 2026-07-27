import React, { useState } from 'react';
import { Search } from 'lucide-react';

export const GlobalSearch = () => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    alert(`Searching global records for: ${query}`);
    // In a real app, this would route to a /search page or filter a global context
  };

  return (
    <form onSubmit={handleSearch} className="relative hidden md:flex items-center w-64 lg:w-96">
      <Search className="absolute left-3 w-5 h-5 text-gray-400 dark:text-gray-500" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search patients, doctors, records..."
        className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 rounded-xl outline-none transition text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
      />
    </form>
  );
};
