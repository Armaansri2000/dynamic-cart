import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useState } from "react";
import categoryConfig from "../data/categoryConfig";

const ALL_CATEGORIES = ["Cars", "Bikes", "Phones", "Computers"];

export default function Navbar() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);

  const activeCategory = searchParams.get("category") || "All";
  const isHome = location.pathname === "/";

  const handleCategoryClick = (cat) => {
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15 py-3">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setSearchParams({})}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <span className="text-xl">🛍️</span>
            <span className="text-lg font-bold text-stone-800 tracking-tight">
              CatalogX
            </span>
          </Link>

          {/* Desktop nav */}
          {isHome && (
            <div className="hidden sm:flex items-center gap-1 text-sm font-medium">
              <button
                onClick={() => handleCategoryClick("All")}
                className={`px-4 py-1.5 rounded-full transition-all ${
                  activeCategory === "All"
                    ? "bg-stone-800 text-white font-semibold"
                    : "text-stone-500 hover:text-stone-800 hover:bg-stone-100"
                }`}
              >
                All
              </button>
              {ALL_CATEGORIES.map((cat) => {
                const config = categoryConfig[cat];
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-4 py-1.5 rounded-full transition-all ${
                      isActive
                        ? `${config.activePill} font-semibold shadow-sm`
                        : "text-stone-500 hover:text-stone-800 hover:bg-stone-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            className="sm:hidden p-2 rounded-lg text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="sm:hidden pb-3 flex flex-col gap-1 text-sm font-medium border-t border-stone-100 pt-2">
            <button
              onClick={() => handleCategoryClick("All")}
              className={`text-left px-3 py-2 rounded-lg transition-colors ${
                activeCategory === "All"
                  ? "bg-stone-800 text-white"
                  : "text-stone-600 hover:text-stone-800 hover:bg-stone-100"
              }`}
            >
              All
            </button>
            {ALL_CATEGORIES.map((cat) => {
              const config = categoryConfig[cat];
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`text-left px-3 py-2 rounded-lg transition-colors ${
                    activeCategory === cat
                      ? `${config.activePill}`
                      : "text-stone-600 hover:text-stone-800 hover:bg-stone-100"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
