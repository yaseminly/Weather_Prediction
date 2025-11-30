import { useState } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  error?: string;
}

export function SearchBar({ onSearch, error }: SearchBarProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input);
    }
  };

  return (
    <div className="mb-6">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search for a city..."
          className="w-full px-6 py-4 pr-12 rounded-3xl shadow-sm border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white/80 backdrop-blur-sm placeholder:text-blue-200"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-br from-blue-200 to-cyan-200 text-white rounded-2xl hover:from-blue-300 hover:to-cyan-300 transition-all duration-300 shadow-sm"
        >
          <Search className="w-5 h-5" />
        </button>
      </form>
      {error && (
        <p className="mt-2 text-rose-400 bg-rose-50/80 px-4 py-2 rounded-2xl">{error}</p>
      )}
    </div>
  );
}