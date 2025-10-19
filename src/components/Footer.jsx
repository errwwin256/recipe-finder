import { Heart, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-yellow-50 to-rose-50 text-gray-700 border-t border-gray-200 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-rose-600 flex items-center justify-center md:justify-start gap-2">
              🍽️ Kusina Filipino
            </h2>
            <p className="text-gray-600 mt-2">
              Bringing{" "}
              <span className="font-medium text-rose-500">
                Filipino flavors
              </span>{" "}
              to your kitchen.
            </p>
          </div>

          {/* Newsletter */}
          <div className="w-full md:w-1/2">
            <form className="flex flex-col sm:flex-row items-center sm:items-stretch gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <button
                type="submit"
                className="bg-rose-500 text-white px-6 py-2 rounded-full hover:bg-rose-600 transition-all"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-2 text-center sm:text-left">
              Get the latest recipes and kitchen inspiration!
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Socials */}
          <div className="flex gap-5 text-gray-600">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:text-blue-600 transition"
            >
              <Facebook />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-pink-500 transition"
            >
              <Instagram />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="hover:text-sky-500 transition"
            >
              <Twitter />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="hover:text-red-600 transition"
            >
              <Youtube />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500 text-center md:text-right">
            Made with{" "}
            <Heart className="inline-block text-rose-500 mx-1" size={16} /> in
            the Philippines
            <br />© {new Date().getFullYear()}{" "}
            <span className="font-medium">Kusina Filipino</span>. Powered by{" "}
            <a
              href="https://www.themealdb.com/"
              className="text-rose-500 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              TheMealDB API
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
