import { Heart } from "lucide-react";

export default function RecipeCard({
  recipe,
  isFavorite,
  onToggleFavorite,
  onViewRecipe,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105">
      <div className="relative">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <button
          onClick={() => onToggleFavorite(recipe)}
          className={`absolute top-3 right-3 p-2 rounded-full shadow-lg transition-all ${
            isFavorite
              ? "bg-red-500 text-white"
              : "bg-white text-gray-600 hover:text-red-500"
          }`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {recipe.strMeal}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
            {recipe.strArea}
          </span>
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
            {recipe.strCategory}
          </span>
        </div>

        <button
          onClick={() => onViewRecipe(recipe)}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all shadow-md"
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}
