import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { animals, species } from "../data/animals";
import AnimalCard from "../components/ui/AnimalCard";

export default function Animals() {
  const [selectedSpecies, setSelectedSpecies] = useState("Tous");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return animals.filter((a) => {
      const matchSpecies =
        selectedSpecies === "Tous" || a.species === selectedSpecies;
      const matchSearch =
        search === "" ||
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.breed.toLowerCase().includes(search.toLowerCase());
      return matchSpecies && matchSearch;
    });
  }, [selectedSpecies, search]);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pt-10 pb-8 lg:pt-16 lg:pb-10 text-center">
        <h1 className="font-display text-4xl lg:text-6xl font-light text-forest-900 mb-4 animate-fade-up">
          Nos Animaux
        </h1>
        <p className="text-warm-500 max-w-md mx-auto font-light animate-fade-up delay-1">
          Trouvez le compagnon qui correspond a votre mode de vie et a votre
          coeur.
        </p>
      </div>

      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pb-16 lg:pb-24">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-8 border-b border-warm-100 animate-fade-up delay-2">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-300"
            />
            <input
              type="text"
              placeholder="Rechercher par nom ou race..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-warm-300 rounded-sm text-sm font-light focus:outline-none focus:border-forest-900 placeholder:text-warm-300 transition-colors bg-white"
            />
          </div>

          {/* Species */}
          <div className="flex gap-2 flex-wrap">
            {species.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSpecies(s)}
                className={`px-4 py-2 rounded-sm text-sm font-medium transition-all duration-200 ${
                  selectedSpecies === s
                    ? "bg-forest-900 text-white"
                    : "border border-warm-300 text-warm-700 hover:border-forest-900 hover:text-forest-900"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="text-sm text-warm-500 mb-8">
          <span className="text-forest-900 font-medium">{filtered.length}</span>{" "}
          {filtered.length > 1 ? "compagnons trouves" : "compagnon trouve"}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((animal, i) => (
              <AnimalCard key={animal.id} animal={animal} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 animate-fade-in">
            <Search size={32} className="mx-auto text-warm-300 mb-4" />
            <p className="font-display text-2xl font-light text-forest-900 mb-2">
              Aucun resultat
            </p>
            <p className="text-warm-500 text-sm mb-6 font-light">
              Aucun animal ne correspond a votre recherche.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedSpecies("Tous");
              }}
              className="text-sm font-medium text-forest-900 underline underline-offset-4 hover:no-underline"
            >
              Reinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
