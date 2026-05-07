import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import catalog from "../data/catalog";
import CategorySection from "../components/CategorySection";

function groupByCategory(items) {
  return items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

const ALL_CATEGORIES = ["Cars", "Bikes", "Phones", "Computers"];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const activeCategory = searchParams.get("category") || "All";

  const filteredItems = useMemo(() => {
    let items = catalog;
    if (activeCategory !== "All") {
      items = items.filter((i) => i.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (i) =>
          i.itemname.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.itemprops.some(
            (p) =>
              p.label.toLowerCase().includes(q) ||
              p.value.toLowerCase().includes(q)
          )
      );
    }
    return items;
  }, [activeCategory, searchQuery]);

  const grouped = useMemo(() => groupByCategory(filteredItems), [filteredItems]);
  const categoriesToShow = ALL_CATEGORIES.filter((c) => grouped[c]?.length > 0);

  const handleCategoryClick = (cat) => {
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">

      {/* Hero — warm, editorial feel */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-3">
              Multi-Category Catalog
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-3 leading-snug">
              Find what you're <br className="hidden sm:block" />
              looking for.
            </h1>
            <p className="text-stone-500 text-sm sm:text-base mb-7">
              Cars, Bikes, Phones, Computers — browse them all in one place.
            </p>

            {/* Search */}
            <div className="relative max-w-md">
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search items, specs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-stone-100 border border-stone-200 text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition"
                  aria-label="Clear search"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="text-5xl mb-4">🔍</span>
            <h3 className="text-lg font-semibold text-stone-700 mb-2">No results found</h3>
            <p className="text-stone-400 text-sm">Try a different search term or category.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                handleCategoryClick("All");
              }}
              className="mt-6 px-5 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-white text-sm font-medium transition"
            >
              Clear filters
            </button>
          </div>
        ) : (
          categoriesToShow.map((cat) => (
            <CategorySection key={cat} category={cat} items={grouped[cat]} />
          ))
        )}
      </main>
    </div>
  );
}
