import { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { ArrowLeft, Heart, Calendar, Ruler, PawPrint, User, Loader2 } from "lucide-react";
import { getAnimalById } from "../lib/animals";

export default function CommunityDetail() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    getAnimalById(id)
      .then(setAnimal)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="pt-16 lg:pt-20">
        <div className="max-w-[1080px] mx-auto px-6 py-24 text-center">
          <Loader2 size={28} className="mx-auto text-forest-900 animate-spin" />
        </div>
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="pt-16 lg:pt-20">
        <div className="max-w-[1080px] mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-light text-forest-900 mb-4">
            Animal introuvable
          </h1>
          <Link
            to="/communaute"
            className="text-forest-900 underline underline-offset-4 hover:no-underline text-sm"
          >
            ← Retour a la communaute
          </Link>
        </div>
      </div>
    );
  }

  const details = [
    { icon: PawPrint, label: "Race", value: animal.breed },
    { icon: Calendar, label: "Age", value: animal.age },
    { icon: Ruler, label: "Taille", value: animal.size },
    { icon: User, label: "Genre", value: animal.gender },
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 py-8 lg:py-14">
        <Link
          to="/communaute"
          className="inline-flex items-center gap-2 text-sm text-warm-500 hover:text-forest-900 mb-8 transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Retour a la communaute
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 animate-fade-up">
          <div>
            <img
              src={animal.image}
              alt={animal.name}
              className="w-full max-h-[500px] object-contain rounded-sm"
            />
          </div>

          <div className="animate-fade-up delay-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-warm-500">
                {animal.species}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-sm font-medium uppercase tracking-wider" style={{ backgroundColor: "#b2d235", color: "#1c3f1d" }}>
                Communaute
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-light text-forest-900 mb-1">
              {animal.name}
            </h1>
            <p className="text-warm-500 font-light text-lg mb-8">{animal.breed}</p>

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

            {animal.personality && animal.personality.length > 0 && (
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
            )}

            <div className="mb-10">
              <h2 className="font-display text-xl font-normal text-forest-900 mb-3">
                A propos de {animal.name}
              </h2>
              <p className="text-warm-500 leading-relaxed font-light">
                {animal.description}
              </p>
            </div>

            {animal.author && (
              <p className="text-xs text-warm-300 mb-6">
                Publie par {animal.author}
              </p>
            )}

            <div className="flex gap-3">
              <Link
                to={`/adoption/${animal.id}?source=community`}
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
      </div>
    </div>
  );
}
