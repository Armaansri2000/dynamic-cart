import { useNavigate } from "react-router-dom";
import { useState } from "react";
import categoryConfig from "../data/categoryConfig";

export default function ItemCard({ item }) {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const config = categoryConfig[item.category] || categoryConfig["Cars"];

  const handleClick = () => {
    navigate(`/item/${encodeURIComponent(item.itemname)}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer rounded-xl overflow-hidden bg-white border border-stone-200 shadow-sm card-hover"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      aria-label={`View details for ${item.itemname}`}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-stone-100">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 img-skeleton" />
        )}
        {imgError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-400">
            <span className="text-4xl mb-1">{config.icon}</span>
            <span className="text-xs">Image unavailable</span>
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
        {/* Category badge */}
        <span className={`absolute top-2.5 left-2.5 text-xs font-medium px-2.5 py-0.5 rounded-full ${config.badge}`}>
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-stone-800 text-sm mb-3 truncate group-hover:text-stone-600 transition-colors">
          {item.itemname}
        </h3>

        {/* First 2 props */}
        <div className="flex flex-wrap gap-1.5">
          {item.itemprops.slice(0, 2).map((prop) => (
            <span
              key={prop.label}
              className="text-xs px-2 py-1 rounded-md bg-stone-100 border border-stone-200 text-stone-600"
            >
              <span className="text-stone-400">{prop.label}:</span>{" "}
              <span className="font-medium text-stone-700">{prop.value}</span>
            </span>
          ))}
          {item.itemprops.length > 2 && (
            <span className="text-xs px-2 py-1 rounded-md bg-stone-100 border border-stone-200 text-stone-400">
              +{item.itemprops.length - 2} more
            </span>
          )}
        </div>

        {/* View details */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-stone-400">View details</span>
          <svg
            className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-700 group-hover:translate-x-0.5 transition-all"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
