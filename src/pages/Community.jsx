import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Loader2, Search } from "lucide-react";
import { getAnimals } from "../lib/animals";
import AnimalCard from "../components/ui/AnimalCard";

export default function Community() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnimals()
      .then(setAnimals)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pt-10 pb-8 lg:pt-16 lg:pb-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-2 animate-fade-up">
              Communaute
            </h1>
            <p className="text-warm-500 font-light animate-fade-up delay-1">
              Animaux proposes a l'adoption par la communaute.
            </p>
          </div>
          <Link
            to="/publier"
            className="btn-expand flex items-center gap-2 border-2 border-forest-900 text-forest-900 px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300 animate-fade-up delay-2"
          >
            <Plus size={16} />
            Publier un animal
          </Link>
        </div>
      </div>

      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pb-16 lg:pb-24">
        {loading ? (
          <div className="text-center py-20">
            <Loader2 size={28} className="mx-auto text-forest-900 animate-spin mb-4" />
            <p className="text-warm-500 text-sm font-light">Chargement...</p>
          </div>
        ) : animals.length > 0 ? (
          <>
            <p className="text-sm text-warm-500 mb-8">
              <span className="text-forest-900 font-medium">{animals.length}</span>{" "}
              {animals.length > 1 ? "annonces publiees" : "annonce publiee"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {animals.map((animal, i) => (
                <AnimalCard key={animal.id} animal={animal} index={i} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20 animate-fade-in">
            <Search size={32} className="mx-auto text-warm-300 mb-4" />
            <p className="font-display text-2xl font-light text-forest-900 mb-2">
              Pas encore d'annonces
            </p>
            <p className="text-warm-500 text-sm font-light mb-8">
              Soyez le premier a publier un animal a l'adoption !
            </p>
            <Link
              to="/publier"
              className="btn-expand inline-flex items-center gap-2 border-2 border-forest-900 text-forest-900 px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
            >
              <Plus size={16} />
              Publier un animal
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
