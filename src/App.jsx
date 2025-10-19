import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import RecipeModal from "./components/RecipeModal";
import LoadingSpinner from "./components/LoadingSpinner";
import { searchRecipes, getFavorites, saveFavorites } from "./utils/api";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    setFavorites(getFavorites());
    handleSearch("adobo");
  }, []);

  const handleSearch = async (query = searchQuery) => {
    if (!query.trim()) return;

    setLoading(true);
    const results = await searchRecipes(query);
    setRecipes(results);
    setLoading(false);
    setShowFavorites(false);
  };

  const toggleFavorite = (recipe) => {
    const isFav = favorites.some((fav) => fav.idMeal === recipe.idMeal);
    let newFavorites;

    if (isFav) {
      newFavorites = favorites.filter((fav) => fav.idMeal !== recipe.idMeal);
    } else {
      newFavorites = [...favorites, recipe];
    }

    setFavorites(newFavorites);
    saveFavorites(newFavorites);
  };

  const isFavorite = (recipeId) => {
    return favorites.some((fav) => fav.idMeal === recipeId);
  };

  const displayRecipes = showFavorites ? favorites : recipes;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 flex flex-col">
      <Header
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
        favoritesCount={favorites.length}
      />

      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={() => handleSearch()}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : displayRecipes.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🔍</span>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {showFavorites ? "No favorites yet!" : "No recipes found"}
            </h2>
            <p className="text-gray-600">
              {showFavorites
                ? "Start adding recipes to your favorites!"
                : "Try searching for something else"}
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {showFavorites ? "Your Favorite Recipes" : "Search Results"}
              </h2>
              <p className="text-gray-600 mt-1">
                Found {displayRecipes.length} delicious recipe
                {displayRecipes.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  isFavorite={isFavorite(recipe.idMeal)}
                  onToggleFavorite={toggleFavorite}
                  onViewRecipe={setSelectedRecipe}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
}

export default App;
