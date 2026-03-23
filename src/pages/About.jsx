import { Heart, Shield, Users, Award } from "lucide-react";
import heroIllustration from "/rectangle 1.png";

const values = [
  {
    icon: Heart,
    title: "Amour inconditionnel",
    desc: "Chaque animal merite un foyer aimant. Nous traitons chacun d'eux comme un membre de notre propre famille.",
  },
  {
    icon: Shield,
    title: "Responsabilite",
    desc: "Nous nous assurons que chaque adoption est un engagement sincere entre l'animal et sa nouvelle famille.",
  },
  {
    icon: Users,
    title: "Transparence totale",
    desc: "Historique complet, suivi veterinaire et conseils personnalises accompagnent chaque adoption.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "15 ans d'experience et plus de 2400 adoptions reussies temoignent de notre engagement quotidien.",
  },
];

const team = [
  { name: "Dr. Sophie Laurent", role: "Veterinaire en chef", initials: "SL" },
  { name: "Marc Dubois", role: "Responsable adoptions", initials: "MD" },
  { name: "Claire Moreau", role: "Comportementaliste", initials: "CM" },
  { name: "Julien Petit", role: "Soigneur animalier", initials: "JP" },
];

const milestones = [
  { year: "2011", event: "Fondation d'AdoptAPet a Paris" },
  { year: "2014", event: "500eme adoption reussie" },
  { year: "2018", event: "Partenariat avec les cliniques veterinaires" },
  { year: "2022", event: "2000 familles heureuses" },
  { year: "2026", event: "Lancement de la plateforme communautaire" },
];

export default function About() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#b2d235" }}>
        <div className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 animate-fade-up">
              <h1 className="font-display text-5xl lg:text-7xl font-light text-forest-900 mb-5">
                Notre Histoire
              </h1>
              <p className="text-forest-900/70 text-lg font-light leading-relaxed max-w-md">
                Depuis 2011, AdoptAPet s'engage a offrir une seconde chance aux
                animaux en leur trouvant des familles aimantes et responsables.
              </p>
            </div>
            <div className="lg:col-span-2 animate-fade-up delay-2">
              <img
                src={heroIllustration}
                alt=""
                className="w-full rounded-sm opacity-40 mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story + Timeline */}
      <section className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          {/* Story */}
          <div className="lg:col-span-3 animate-fade-up">
            <h2 className="font-display text-3xl lg:text-4xl font-light text-forest-900 mb-8">
              Comment tout a commence
            </h2>
            <div className="space-y-5 text-warm-500 leading-relaxed font-light">
              <p>
                AdoptAPet est ne d'une conviction simple :{" "}
                <strong className="text-forest-900 font-medium">
                  chaque animal merite une famille
                </strong>
                . Fonde par le Dr. Sophie Laurent, notre refuge a commence comme
                un petit local avant de devenir l'une des animaleries les plus
                respectees de Paris.
              </p>
              <p>
                Notre approche combine l'expertise veterinaire, le conseil
                comportemental et un suivi personnalise pour garantir que chaque
                adoption soit une reussite durable. Nous ne vendons pas des
                animaux — nous creons des familles.
              </p>
              <p>
                Aujourd'hui, avec plus de 2 400 adoptions reussies et une
                communaute de familles fideles, nous continuons de porter notre
                mission avec la meme passion qu'au premier jour.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-2 animate-fade-up delay-2">
            <h3 className="font-display text-xl font-normal text-forest-900 mb-6">
              Moments cles
            </h3>
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 bg-lime-500 rounded-full" />
                    {i < milestones.length - 1 && (
                      <div className="w-px h-8 bg-warm-100 mt-1.5" />
                    )}
                  </div>
                  <div className="-mt-1">
                    <span className="text-xs font-semibold text-lime-500 uppercase tracking-wider">
                      {m.year}
                    </span>
                    <p className="text-sm text-warm-700">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-forest-50 border-y border-forest-100">
        <div className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <h2 className="font-display text-4xl lg:text-5xl font-light text-forest-900 text-center mb-14">
            Nos Valeurs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <v.icon
                  size={32}
                  strokeWidth={1.5}
                  className="text-forest-900 mb-4"
                />
                <h3 className="font-display text-xl font-normal text-forest-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-warm-500 leading-relaxed font-light">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-[1080px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <h2 className="font-display text-4xl lg:text-5xl font-light text-forest-900 text-center mb-14">
          Notre Equipe
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <div
              key={member.name}
              className="text-center animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ backgroundColor: "#b2d235" }}
              >
                <span className="font-display text-xl font-light text-forest-900">
                  {member.initials}
                </span>
              </div>
              <h3 className="font-display text-lg font-normal text-forest-900">
                {member.name}
              </h3>
              <p className="text-sm text-warm-500 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
