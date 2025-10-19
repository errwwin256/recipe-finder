import { Heart, ChefHat, Sparkles } from "lucide-react";

export default function Header({
  showFavorites,
  setShowFavorites,
  favoritesCount,
}) {
  return (
    <div className="relative bg-gradient-to-r from-yellow-50 to-rose-50 text-gray-700 shadow-2xl overflow-hidden border-b border-gray-200">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-rose-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-8">
        {/* Logo and Title Section */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white bg-opacity-30 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
              <span className="text-5xl">🍽️</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-4xl font-bold tracking-tight text-rose-600">
                  Kusina Filipino
                </h1>
                <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
              </div>
              <p className="text-gray-600 text-base flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-rose-500" />
                Discover authentic Filipino recipes and more
              </p>
            </div>
          </div>

          {/* Stats Badge */}
          <div className="bg-white bg-opacity-40 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
            <p className="text-sm font-semibold text-gray-700">
              {favoritesCount} {favoritesCount === 1 ? "Favorite" : "Favorites"}{" "}
              Saved ❤️
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setShowFavorites(false)}
            className={`px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg ${
              !showFavorites
                ? "bg-rose-500 text-white shadow-2xl"
                : "bg-white bg-opacity-40 backdrop-blur-sm text-gray-700 hover:bg-opacity-50"
            }`}
          >
            <span className="flex items-center gap-2">🏠 All Recipes</span>
          </button>
          <button
            onClick={() => setShowFavorites(true)}
            className={`px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg relative ${
              showFavorites
                ? "bg-rose-500 text-white shadow-2xl"
                : "bg-white bg-opacity-40 backdrop-blur-sm text-gray-700 hover:bg-opacity-50"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${
                showFavorites ? "fill-current animate-pulse" : ""
              }`}
            />
            My Favorites
            {favoritesCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                {favoritesCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-rose-400 to-red-400"></div>
    </div>
  );
}
