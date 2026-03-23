import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function AnimalCard({ animal, index = 0 }) {
  const isCommunity = animal.source === "community";
  const detailPath = isCommunity
    ? `/communaute/${animal.id}`
    : `/animaux/${animal.id}`;

  return (
    <div
      className="group flex flex-col h-full animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-sm mb-4">
        <img
          src={animal.image}
          alt={animal.name}
          className="w-full h-64 object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        <button
          className="absolute top-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white hover:text-forest-900 transition-all duration-200 opacity-0 group-hover:opacity-100"
          aria-label={`Ajouter ${animal.name} aux favoris`}
        >
          <Heart size={16} />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="bg-forest-900/80 text-white text-xs font-medium px-3 py-1 rounded-sm uppercase tracking-wider">
            {animal.species}
          </span>
          {isCommunity && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-sm uppercase tracking-wider" style={{ backgroundColor: "#b2d235", color: "#1c3f1d" }}>
              Communaute
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 bg-forest-50/60 p-4 rounded-sm">
        <div className="flex items-baseline justify-between mb-1">
          <h3 className="font-display text-2xl font-light text-forest-900">
            {animal.name}
          </h3>
          <span className="text-xs text-warm-500 font-medium">{animal.age}</span>
        </div>
        <p className="text-sm text-warm-500 mb-3">{animal.breed}</p>

        <div className="flex flex-wrap gap-1.5 mb-4 flex-1">
          {animal.personality && animal.personality.map((trait) => (
            <span
              key={trait}
              className="text-[11px] font-medium uppercase tracking-wider text-forest-800 bg-sage-50 px-2.5 py-1 rounded-sm"
            >
              {trait}
            </span>
          ))}
        </div>

        <Link
          to={detailPath}
          className="btn-expand inline-block border-2 border-forest-900 text-forest-900 px-5 py-2 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300 w-full text-center"
        >
          Decouvrir
        </Link>
      </div>
    </div>
  );
}
