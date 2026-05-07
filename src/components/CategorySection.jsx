import ItemCard from "./ItemCard";
import categoryConfig from "../data/categoryConfig";

export default function CategorySection({ category, items }) {
  const config = categoryConfig[category] || {};

  return (
    <section id={category} className="mb-12">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-1 h-6 rounded-full ${config.bar}`} />
        <h2 className="text-lg font-bold text-stone-800">{category}</h2>
      </div>

      {/* Mobile: horizontal scroll */}
      <div
        className="flex gap-4 overflow-x-auto pb-2 sm:hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {items.map((item, i) => (
          <div key={item.itemname} className="flex-shrink-0 w-60">
            <ItemCard item={item} index={i} />
          </div>
        ))}
      </div>

      {/* Desktop: responsive grid */}
      <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((item, i) => (
          <ItemCard key={item.itemname} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
