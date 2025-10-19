const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const searchRecipes = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/search.php?s=${query}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};

export const getRecipeById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error("Error fetching recipe details:", error);
    return null;
  }
};

export const getRandomRecipes = async () => {
  try {
    const promises = Array(9)
      .fill()
      .map(() => fetch(`${API_BASE_URL}/random.php`).then((res) => res.json()));
    const results = await Promise.all(promises);
    return results.map((data) => data.meals[0]).filter(Boolean);
  } catch (error) {
    console.error("Error fetching random recipes:", error);
    return [];
  }
};

export const getFavorites = () => {
  const favorites = localStorage.getItem("favorites");
  return favorites ? JSON.parse(favorites) : [];
};

export const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

export const addToFavorites = (recipe) => {
  const favorites = getFavorites();
  if (!favorites.some((fav) => fav.idMeal === recipe.idMeal)) {
    const newFavorites = [...favorites, recipe];
    saveFavorites(newFavorites);
    return newFavorites;
  }
  return favorites;
};

export const removeFromFavorites = (recipeId) => {
  const favorites = getFavorites();
  const newFavorites = favorites.filter((fav) => fav.idMeal !== recipeId);
  saveFavorites(newFavorites);
  return newFavorites;
};
