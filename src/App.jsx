import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ItemDetail from "./pages/ItemDetail";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/item/:itemname" element={<ItemDetail />} />
          {/* 404 fallback */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 bg-stone-50">
                <span className="text-6xl mb-5">🚧</span>
                <h2 className="text-xl font-bold text-stone-800 mb-2">Page not found</h2>
                <a
                  href="/"
                  className="mt-4 px-5 py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-white font-medium text-sm transition"
                >
                  Go Home
                </a>
              </div>
            }
          />
        </Routes>

        {/* Footer */}
        <footer className="border-t border-stone-200 bg-white py-7 mt-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
            <div className="flex items-center gap-2">
              <span className="text-base">🛍️</span>
              <span className="font-semibold text-stone-600">CatalogX</span>
            </div>
            <p>Dynamic Multi-Category Product Catalog</p>
            <p>© {new Date().getFullYear()} All rights reserved</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
