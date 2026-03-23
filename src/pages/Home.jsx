import { Link } from "react-router-dom";
import {
  Heart,
  Shield,
  Users,
  PawPrint,
  Stethoscope,
  HomeIcon,
  Award,
} from "lucide-react";
import { animals, stats, testimonials } from "../data/animals";
import AnimalCard from "../components/ui/AnimalCard";
import StatCard from "../components/ui/StatCard";
import TestimonialCard from "../components/ui/TestimonialCard";
import heroIllustration from "/rectangle 1.png";

const statIcons = [PawPrint, HomeIcon, Award, Heart];

const reasons = [
  {
    icon: Stethoscope,
    title: "Suivi veterinaire complet",
    desc: "Chaque animal est vaccine, sterilise et suivi par nos veterinaires partenaires avant l'adoption.",
  },
  {
    icon: Shield,
    title: "Adoption responsable",
    desc: "Nous verifions que chaque adoptant offre un environnement adapte au bien-etre de l'animal.",
  },
  {
    icon: Heart,
    title: "Accompagnement durable",
    desc: "Notre equipe vous conseille et vous soutient avant, pendant et apres l'adoption.",
  },
  {
    icon: Users,
    title: "Grande communaute",
    desc: "Plus de 1800 familles font deja partie de la grande famille AdoptAPet.",
  },
];

export default function Home() {
  const featured = animals.filter((a) => a.featured);

  return (
    <div className="pt-16 lg:pt-20">
      {/* ─── Hero ─── */}
      <section className="max-w-[1080px] mx-auto px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          {/* Text — 3/5 */}
          <div className="lg:col-span-3 animate-fade-up">
            <h1 className="font-display text-5xl lg:text-7xl font-light leading-[1.1] text-forest-900 mb-6">
              Trouvez votre compagnon ideal.
            </h1>
            <p className="text-warm-500 text-lg leading-relaxed mb-8 max-w-md font-light">
              Offrez une seconde chance a un animal qui n'attend que votre amour.
              Chiens, chats, oiseaux et bien d'autres vous attendent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/animaux"
                className="btn-expand border-2 border-forest-900 text-forest-900 px-7 py-3 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300 text-center"
              >
                Voir nos animaux
              </Link>
              <Link
                to="/a-propos"
                className="text-warm-500 px-7 py-3 text-sm font-medium hover:text-forest-900 transition-colors text-center"
              >
                En savoir plus →
              </Link>
            </div>
          </div>

          {/* Illustration — 2/5 */}
          <div className="lg:col-span-2 animate-fade-up delay-2">
            <img
              src={heroIllustration}
              alt="Illustration d'animaux — chien, chat, lapin et oiseau"
              className="w-full rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="bg-forest-50 border-y border-forest-100">
        <div className="max-w-[1080px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-forest-100">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.label}
                icon={statIcons[i]}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured animals ─── */}
      <section className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-4">
            Nos compagnons en vedette
          </h2>
          <p className="text-warm-500 max-w-md mx-auto font-light">
            Ces adorables compagnons n'attendent plus que vous pour commencer une
            nouvelle vie remplie d'amour.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((animal, i) => (
            <AnimalCard key={animal.id} animal={animal} index={i} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/animaux"
            className="btn-expand border-2 border-forest-900 text-forest-900 px-8 py-3 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
          >
            Voir tous les animaux
          </Link>
        </div>
      </section>

      {/* ─── Why us ─── */}
      <section className="bg-sage-50 border-y border-sage-100">
        <div className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-4">
              Pourquoi adopter chez nous ?
            </h2>
            <p className="text-warm-500 max-w-lg mx-auto font-light">
              Nous mettons tout en oeuvre pour le bien-etre de nos animaux et
              pour le bonheur de vos familles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, i) => (
              <div
                key={reason.title}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mb-4">
                  <reason.icon
                    size={32}
                    strokeWidth={1.5}
                    className="text-forest-900"
                  />
                </div>
                <h3 className="font-display text-xl font-normal text-forest-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-warm-500 leading-relaxed font-light">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-4">
            Ils ont adopte, ils racontent
          </h2>
          <p className="text-warm-500 max-w-md mx-auto font-light">
            Les plus belles histoires naissent d'une rencontre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </section>

      {/* ─── CTA with illustration ─── */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#b2d235" }}>
        <div className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <h2 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-5">
                Pret a changer une vie ?
              </h2>
              <p className="text-forest-900/70 mb-8 max-w-md text-lg font-light leading-relaxed">
                Chaque adoption est une histoire d'amour qui commence. Venez
                rencontrer votre futur compagnon et donnez-lui la famille qu'il
                merite.
              </p>
              <Link
                to="/animaux"
                className="btn-expand inline-block border-2 border-forest-900 text-forest-900 px-8 py-3 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
              >
                Commencer l'aventure
              </Link>
            </div>
            <div className="lg:col-span-2">
              <img
                src={heroIllustration}
                alt=""
                className="w-full rounded-sm opacity-30 mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
