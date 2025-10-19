import { X, ChefHat, Users } from "lucide-react";

function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b-2 border-orange-200 p-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-gray-800 pr-8">
            {recipe.strMeal}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-64 object-cover rounded-2xl mb-4 shadow-lg"
          />

          <div className="flex gap-4 mb-6 flex-wrap">
            <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full">
              <ChefHat className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-semibold text-orange-800">
                {recipe.strCategory}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full">
              <Users className="w-5 h-5 text-red-600" />
              <span className="text-sm font-semibold text-red-800">
                {recipe.strArea}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-2xl">🥘</span> Ingredients
            </h3>
            <ul className="space-y-2 bg-orange-50 p-4 rounded-xl">
              {ingredients.map((ingredient, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-gray-700"
                >
                  <span className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-2xl">👨‍🍳</span> Instructions
            </h3>
            <div className="bg-yellow-50 p-4 rounded-xl">
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {recipe.strInstructions}
              </p>
            </div>
          </div>

          {recipe.strYoutube && (
            <div className="text-center">
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition-all shadow-lg"
              >
                <span>📺</span> Watch Video Tutorial
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;
