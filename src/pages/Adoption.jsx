import { useState, useEffect } from "react";
import { useParams, useSearchParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, Loader2, PawPrint } from "lucide-react";
import { animals } from "../data/animals";
import { getAnimalById } from "../lib/animals";
import { submitAdoptionRequest } from "../lib/adoptions";

export default function Adoption() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const source = searchParams.get("source") || "local";
  const navigate = useNavigate();

  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (source === "community") {
      getAnimalById(id)
        .then(setAnimal)
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      const found = animals.find((a) => a.id === Number(id));
      setAnimal(found || null);
      setLoading(false);
    }
  }, [id, source]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!animal) return;

    setSubmitting(true);
    try {
      const formData = new FormData(e.target);

      await submitAdoptionRequest({
        animalId: String(animal.id),
        animalName: animal.name,
        animalSpecies: animal.species,
        animalImage: animal.image,
        animalSource: source,
        requesterName: formData.get("name"),
        requesterEmail: formData.get("email"),
        requesterPhone: formData.get("phone"),
        message: formData.get("message"),
      });

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Une erreur est survenue. Veuillez reessayer.");
    } finally {
      setSubmitting(false);
    }
  }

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
            to="/animaux"
            className="text-forest-900 underline underline-offset-4 hover:no-underline text-sm"
          >
            ← Retour aux animaux
          </Link>
        </div>
      </div>
    );
  }

  const inputClasses =
    "w-full px-4 py-3 border border-warm-300 rounded-sm text-sm font-light focus:outline-none focus:border-forest-900 placeholder:text-warm-300 transition-colors bg-white";

  const backPath = source === "community" ? `/communaute/${id}` : `/animaux/${id}`;

  return (
    <div className="pt-16 lg:pt-20">
      <div className="max-w-[720px] mx-auto px-6 lg:px-8 py-10 lg:py-16">
        <Link
          to={backPath}
          className="inline-flex items-center gap-2 text-sm text-warm-500 hover:text-forest-900 mb-8 transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Retour a la fiche
        </Link>

        {submitted ? (
          <div className="border border-warm-100 rounded-sm p-12 text-center animate-scale-in">
            <CheckCircle size={40} strokeWidth={1.5} className="mx-auto text-forest-900 mb-5" />
            <h2 className="font-display text-2xl font-light text-forest-900 mb-3">
              Demande envoyee !
            </h2>
            <p className="text-warm-500 font-light max-w-sm mx-auto mb-8">
              Votre demande d'adoption pour <strong className="text-forest-900">{animal.name}</strong> a ete
              enregistree. Nous vous contacterons bientot.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate("/mes-demandes")}
                className="border-2 border-forest-900 text-forest-900 px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
              >
                Voir mes demandes
              </button>
              <button
                onClick={() => navigate("/animaux")}
                className="text-sm text-warm-500 hover:text-forest-900 transition-colors underline underline-offset-4"
              >
                Continuer a explorer
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-3 animate-fade-up text-center">
              Demande d'adoption
            </h1>
            <p className="text-warm-500 font-light text-center mb-10 animate-fade-up delay-1">
              Remplissez le formulaire pour adopter cet animal.
            </p>

            {/* Animal summary */}
            <div className="flex items-center gap-5 border border-warm-100 rounded-sm p-5 mb-10 animate-fade-up delay-1">
              <img
                src={animal.image}
                alt={animal.name}
                className="w-24 h-24 object-cover rounded-sm"
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <PawPrint size={14} className="text-warm-500" />
                  <span className="text-xs uppercase tracking-[0.12em] text-warm-500 font-medium">
                    {animal.species}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-light text-forest-900">
                  {animal.name}
                </h2>
                <p className="text-sm text-warm-500">{animal.breed} · {animal.age}</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-up delay-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-forest-900 mb-2 font-medium">
                    Votre nom *
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    className={inputClasses}
                    placeholder="Ex: Marie Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm text-forest-900 mb-2 font-medium">
                    Email *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    className={inputClasses}
                    placeholder="Ex: marie@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Telephone
                </label>
                <input
                  name="phone"
                  type="tel"
                  className={inputClasses}
                  placeholder="Ex: 034 01 001 01"
                />
              </div>

              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Pourquoi souhaitez-vous adopter {animal.name} ? *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className={`${inputClasses} resize-none`}
                  placeholder="Parlez-nous de vous, de votre environnement, de votre experience avec les animaux..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 border-2 border-forest-900 text-forest-900 px-8 py-3.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  "Envoyer la demande"
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
