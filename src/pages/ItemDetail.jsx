import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import catalog from "../data/catalog";
import categoryConfig from "../data/categoryConfig";

export default function ItemDetail() {
  const { itemname } = useParams();
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const item = catalog.find(
    (i) => i.itemname === decodeURIComponent(itemname)
  );

  if (!item) {
    return (
      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center text-center px-4">
        <span className="text-6xl mb-5">😕</span>
        <h2 className="text-xl font-bold text-stone-800 mb-2">Item not found</h2>
        <p className="text-stone-500 text-sm mb-7">
          This item doesn't exist in the catalog.
        </p>
        <Link
          to="/"
          className="px-5 py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-white font-medium text-sm transition"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  const config = categoryConfig[item.category] || categoryConfig["Cars"];
  const related = catalog
    .filter((i) => i.category === item.category && i.itemname !== item.itemname)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-stone-50">

      {/* Top bar */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
          {/* Back */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-800 transition group"
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-stone-400" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-stone-700 transition-colors">Home</Link>
            <span>/</span>
            <Link to={`/?category=${item.category}`} className="hover:text-stone-700 transition-colors">
              {item.category}
            </Link>
            <span>/</span>
            <span className="text-stone-600 truncate max-w-[140px]">{item.itemname}</span>
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Image */}
          <div className="rounded-xl overflow-hidden bg-stone-100 border border-stone-200 aspect-video lg:aspect-[4/3] relative">
            {!imgLoaded && !imgError && (
              <div className="absolute inset-0 img-skeleton" />
            )}
            {imgError ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-400">
                <span className="text-6xl mb-2">{config.icon}</span>
                <span className="text-sm">Image unavailable</span>
              </div>
            ) : (
              <img
                src={item.image}
                alt={item.itemname}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
              />
            )}
            {/* Category badge */}
            <span className={`absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full ${config.badge}`}>
              {item.category}
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-5">
              <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-1.5 leading-snug">
                {item.itemname}
              </h1>
              <span className={`text-sm font-medium ${config.accentText}`}>
                {item.category}
              </span>
            </div>

            <hr className="border-stone-200 mb-5" />

            {/* Specs — fully dynamic from itemprops */}
            <div>
              <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-3">
                Specifications
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.itemprops.map((prop) => (
                  <div
                    key={prop.label}
                    className="flex flex-col gap-0.5 px-4 py-3 rounded-lg bg-white border border-stone-200 hover:border-stone-300 transition-colors"
                  >
                    <span className="text-xs text-stone-400 uppercase tracking-wide font-medium">
                      {prop.label}
                    </span>
                    <span className="text-sm font-semibold text-stone-800">
                      {prop.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 text-xs text-stone-400">
              {item.itemprops.length} specification{item.itemprops.length !== 1 ? "s" : ""} listed
            </p>
          </div>
        </div>

        {/* Related items */}
        {related.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center gap-2.5 mb-5">
              <div className={`w-1 h-5 rounded-full ${config.bar}`} />
              <h2 className="text-base font-bold text-stone-800">More in {item.category}</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((rel) => (
                <RelatedCard key={rel.itemname} item={rel} config={config} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RelatedCard({ item, config }) {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={() => navigate(`/item/${encodeURIComponent(item.itemname)}`)}
      className="group cursor-pointer rounded-xl overflow-hidden bg-white border border-stone-200 shadow-sm card-hover"
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        e.key === "Enter" && navigate(`/item/${encodeURIComponent(item.itemname)}`)
      }
      aria-label={`View ${item.itemname}`}
    >
      <div className="relative h-28 bg-stone-100">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 img-skeleton" />
        )}
        {imgError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-stone-100 text-stone-400">
            <span className="text-3xl">{config.icon}</span>
          </div>
        ) : (
          <img
            src={item.image}
            alt={item.itemname}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div className="p-3">
        <p className="text-sm font-semibold text-stone-800 truncate group-hover:text-stone-600 transition-colors">
          {item.itemname}
        </p>
        {item.itemprops[0] && (
          <p className="text-xs text-stone-400 mt-0.5 truncate">
            {item.itemprops[0].label}: {item.itemprops[0].value}
          </p>
        )}
      </div>
    </div>
  );
}
