export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animated Spinner with Multiple Layers */}
      <div className="relative w-24 h-24 mb-6">
        {/* Outer ring */}
        <div className="absolute inset-0 border-4 border-orange-200 rounded-full"></div>

        {/* Spinning gradient ring */}
        <div className="absolute inset-0 border-4 border-transparent border-t-orange-600 border-r-red-600 rounded-full animate-spin"></div>

        {/* Inner spinning ring */}
        <div
          className="absolute inset-2 border-4 border-transparent border-t-yellow-500 border-l-orange-500 rounded-full animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "1s" }}
        ></div>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl animate-bounce">🍽️</span>
        </div>
      </div>

      {/* Loading Text */}
      <div className="text-center space-y-2">
        <p className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          Loading delicious recipes...
        </p>
        <p className="text-gray-500 text-sm animate-pulse">
          Preparing your culinary journey 👨‍🍳
        </p>
      </div>

      {/* Animated dots */}
      <div className="flex gap-2 mt-4">
        <span
          className="w-3 h-3 bg-orange-500 rounded-full animate-bounce"
          style={{ animationDelay: "0s" }}
        ></span>
        <span
          className="w-3 h-3 bg-red-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></span>
        <span
          className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.4s" }}
        ></span>
      </div>

      {/* Fun loading messages */}
      <div className="mt-6 bg-orange-50 px-6 py-3 rounded-full shadow-sm">
        <p className="text-orange-700 text-sm font-medium">
          🥘 Mixing ingredients with love...
        </p>
      </div>
    </div>
  );
}
