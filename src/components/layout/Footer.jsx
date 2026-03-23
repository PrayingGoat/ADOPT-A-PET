import { Link } from "react-router-dom";
import logoImg from "/image.png";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={logoImg} alt="" className="w-7 h-7 invert brightness-200" />
              <span className="font-display text-xl font-light">AdoptAPet</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Projet de demonstration — plateforme d'adoption d'animaux de
              compagnie. Chaque animal merite un foyer aimant.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold mb-5 uppercase tracking-[0.15em] text-white/40">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Accueil" },
                { to: "/animaux", label: "Nos Animaux" },
                { to: "/communaute", label: "Communaute" },
                { to: "/publier", label: "Publier un animal" },
                { to: "/a-propos", label: "A propos" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Project info */}
          <div>
            <h3 className="text-xs font-semibold mb-5 uppercase tracking-[0.15em] text-white/40">
              A propos du projet
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Ce projet est un exercice de design et de developpement front-end
              realise avec React, Tailwind CSS et Vite.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>&copy; 2026 AdoptAPet. Tous droits reserves.</p>
          <p>Concu avec soin par Fitiavana Ramahatratra</p>
        </div>
      </div>
    </footer>
  );
}
