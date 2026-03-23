import { useParams, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Heart, Calendar, Ruler, PawPrint, User } from "lucide-react";
import { animals } from "../data/animals";
import AnimalCard from "../components/ui/AnimalCard";

export default function AnimalDetail() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const animal = animals.find((a) => a.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!animal) {
    return (
      <div className="pt-16 lg:pt-20">
        <div className="max-w-[1080px] mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-light text-forest-900 mb-4">
            Animal introuvable
          </h1>
          <Link
            to="/animaux"
            className="text-forest-900 underline underline-offset-4 hover:no-underline text-sm"
          >
            ← Retour aux animaux
          </Link>
        </div>
      </div>
    );
  }

  const similar = animals
    .filter((a) => a.species === animal.species && a.id !== animal.id)
    .slice(0, 3);

  const details = [
    { icon: PawPrint, label: "Race", value: animal.breed },
    { icon: Calendar, label: "Age", value: animal.age },
    { icon: Ruler, label: "Taille", value: animal.size },
    { icon: User, label: "Genre", value: animal.gender },
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 py-8 lg:py-14">
        {/* Back */}
        <Link
          to="/animaux"
          className="inline-flex items-center gap-2 text-sm text-warm-500 hover:text-forest-900 mb-8 transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Retour aux animaux
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 animate-fade-up">
          {/* Image */}
          <div>
            <img
              src={animal.image}
              alt={animal.name}
              className="w-full max-h-[500px] object-contain rounded-sm"
            />
          </div>

          {/* Info */}
          <div className="animate-fade-up delay-1">
            <span className="text-xs font-medium uppercase tracking-[0.15em] text-warm-500 mb-2 block">
              {animal.species}
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-light text-forest-900 mb-1">
              {animal.name}
            </h1>
            <p className="text-warm-500 font-light text-lg mb-8">{animal.breed}</p>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {details.map((d) => (
                <div key={d.label} className="border border-warm-100 rounded-sm p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <d.icon size={14} strokeWidth={1.5} className="text-warm-500" />
                    <span className="text-[11px] uppercase tracking-[0.12em] text-warm-500 font-medium">
                      {d.label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-forest-900">{d.value}</p>
                </div>
              ))}
            </div>

            {/* Personality */}
            <div className="mb-8">
              <h2 className="font-display text-xl font-normal text-forest-900 mb-3">
                Personnalite
              </h2>
              <div className="flex flex-wrap gap-2">
                {animal.personality.map((trait) => (
                  <span
                    key={trait}
                    className="text-xs font-medium uppercase tracking-wider text-forest-800 bg-sage-50 border border-sage-100 px-3 py-1.5 rounded-sm"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="font-display text-xl font-normal text-forest-900 mb-3">
                A propos de {animal.name}
              </h2>
              <p className="text-warm-500 leading-relaxed font-light">
                {animal.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Link
                to={`/adoption/${animal.id}?source=local`}
                className="btn-expand flex-1 border-2 border-forest-900 text-forest-900 py-3 rounded-sm text-center text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
              >
                Demande d'adoption
              </Link>
              <button
                className="border border-warm-300 text-warm-500 p-3 rounded-sm hover:border-forest-900 hover:text-forest-900 transition-all duration-200"
                aria-label="Ajouter aux favoris"
              >
                <Heart size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Similar */}
        {similar.length > 0 && (
          <section className="mt-20 pt-14 border-t border-warm-100 animate-fade-up delay-3">
            <div className="flex items-baseline justify-between mb-10">
              <h2 className="font-display text-3xl font-light text-forest-900">
                Vous aimerez aussi
              </h2>
              <Link
                to="/animaux"
                className="text-sm text-warm-500 hover:text-forest-900 transition-colors"
              >
                Voir tout →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {similar.map((a, i) => (
                <AnimalCard key={a.id} animal={a} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
