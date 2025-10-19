import { Search, TrendingUp, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function SearchBar({ searchQuery, setSearchQuery, onSearch }) {
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  const popularSearches = [
    { name: "Adobo", emoji: "🍗", color: "from-orange-500 to-red-500" },
    { name: "Sinigang", emoji: "🍲", color: "from-red-500 to-pink-500" },
    { name: "Lumpia", emoji: "🌯", color: "from-yellow-500 to-orange-500" },
    { name: "Chicken", emoji: "🐔", color: "from-orange-400 to-red-400" },
    { name: "Beef", emoji: "🥩", color: "from-red-600 to-red-700" },
    { name: "Seafood", emoji: "🦐", color: "from-blue-500 to-cyan-500" },
  ];

  return (
    <div className="relative bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 shadow-2xl -mt-6 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-red-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-8">
        {/* Search Input Section */}
        <div className="flex gap-3 mb-6">
          <div
            className={`flex-1 relative transition-all duration-300 ${
              isFocused ? "transform scale-105" : ""
            }`}
          >
            <Search
              className={`absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors ${
                isFocused ? "text-orange-600" : "text-gray-400"
              }`}
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search for delicious recipes... (try 'adobo', 'sinigang')"
              className={`w-full pl-14 pr-12 py-4 rounded-2xl text-gray-800 font-medium shadow-2xl transition-all duration-300 ${
                isFocused ? "ring-4 ring-yellow-300 ring-opacity-50" : "ring-0"
              } focus:outline-none`}
            />

            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-all"
                aria-label="Clear search"
              >
                <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>

          <button
            onClick={onSearch}
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-2xl font-bold hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-2xl transform hover:scale-105 flex items-center gap-2 hover:shadow-yellow-300/50"
          >
            <Search className="w-5 h-5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* Popular Searches Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-yellow-300" />
            <span className="text-white text-sm font-bold flex items-center gap-1">
              Trending Searches
              <Sparkles className="w-3 h-3 text-yellow-300 animate-pulse" />
            </span>
          </div>

          <div className="flex gap-3 flex-wrap">
            {popularSearches.map((tag) => (
              <button
                key={tag.name}
                onClick={() => {
                  setSearchQuery(tag.name);
                  setTimeout(() => onSearch(), 100);
                }}
                className={`group bg-gradient-to-r ${tag.color} hover:shadow-lg text-white px-4 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-110 hover:shadow-xl flex items-center gap-2 shadow-md`}
              >
                <span className="group-hover:scale-125 transition-transform">
                  {tag.emoji}
                </span>
                <span>{tag.name}</span>
              </button>
            ))}
          </div>

          {/* Quick Tip */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 mt-4">
            <p className="text-white text-xs flex items-center gap-2">
              <span className="text-lg">💡</span>
              <span>
                <strong>Pro Tip:</strong> Search by ingredient, dish name, or
                cuisine type for best results!
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400"></div>
    </div>
  );
}
