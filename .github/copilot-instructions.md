# Copilot Instructions for AI Agents

## Project Overview
- **Recipe Finder** is a React + Vite web app for searching, viewing, and favoriting recipes using [TheMealDB API](https://www.themealdb.com/api.php).
- Main UI components are in `src/components/`. API logic is in `src/utils/api.js`. App entry is `src/App.jsx`.
- Styling uses Tailwind CSS (`tailwind.config.js`, `postcss.config.js`).

## Architecture & Data Flow
- **App State**: Managed in `App.jsx` using React hooks (`useState`, `useEffect`).
- **API Integration**: All external API calls are in `src/utils/api.js`. Functions: `searchRecipes`, `getRecipeById`, `getRandomRecipes`, `getFavorites`.
- **Favorites**: Stored in browser `localStorage` via `getFavorites` and `saveFavorites` (see `api.js`).
- **Component Communication**: Props are used for data and event handling (e.g., `RecipeCard` receives `recipe`, `isFavorite`, `onToggleFavorite`).
- **UI Patterns**: Components use Tailwind utility classes for layout and style. Icons from `lucide-react`.

## Developer Workflows
- **Start Dev Server**: `npm run dev` (uses Vite, hot reload enabled)
- **Build for Production**: `npm run build`
- **Preview Build**: `npm run preview`
- **Lint**: `npm run lint` (ESLint config in `eslint.config.js`)
- **No built-in tests**: No test scripts or test files present.

## Project-Specific Conventions
- **Search**: Default search is for "adobo" on load (`App.jsx`). Popular searches are defined in `SearchBar.jsx`.
- **Error Handling**: API errors are logged to console and return empty arrays/nulls (see `api.js`).
- **Favorites**: Recipes are identified by `idMeal` (from TheMealDB).
- **Component Structure**: Each major UI part (header, footer, search, recipe card, modal, spinner) is a separate file in `src/components/`.
- **No TypeScript**: Project is JavaScript-only, but some type packages are present for future use.

## Integration Points & External Dependencies
- **TheMealDB API**: All recipe data comes from this public API.
- **Tailwind CSS**: Used for all styling.
- **Lucide React**: Used for icons.
- **Vite**: Build and dev server.

## Examples
- To add a new API call, extend `src/utils/api.js` and import in `App.jsx`.
- To add a new UI feature, create a component in `src/components/` and connect via props/state in `App.jsx`.

## Key Files
- `src/App.jsx`: Main app logic and state
- `src/utils/api.js`: API and localStorage logic
- `src/components/`: All UI components
- `package.json`: Scripts and dependencies
- `tailwind.config.js`: Tailwind setup

---
**Update this file if you add new workflows, conventions, or major features.**
