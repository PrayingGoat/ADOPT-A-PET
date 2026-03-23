import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logoImg from "/image.png";

const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/animaux", label: "Nos Animaux" },
  { to: "/communaute", label: "Communaute" },
  { to: "/publier", label: "Publier" },
  { to: "/a-propos", label: "A propos" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_5px_rgba(0,0,0,0.08)]"
          : "bg-white"
      }`}
    >
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logoImg}
              alt="AdoptAPet"
              className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-display text-2xl font-light tracking-tight text-forest-900">
              AdoptAPet
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-normal transition-all duration-200 hover:opacity-80 ${
                  location.pathname === link.to
                    ? "text-forest-900 font-medium"
                    : "text-warm-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/animaux"
              className="btn-expand ml-2 border-2 border-forest-900 text-forest-900 px-5 py-2 rounded text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
            >
              Adopter
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-forest-900"
            aria-label="Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 space-y-1 bg-white border-t border-warm-100">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`block py-3 text-sm transition-colors ${
                location.pathname === link.to
                  ? "text-forest-900 font-medium"
                  : "text-warm-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/animaux"
            onClick={() => setMenuOpen(false)}
            className="block text-center border-2 border-forest-900 text-forest-900 px-5 py-2.5 rounded text-sm font-medium mt-3 hover:bg-forest-900 hover:text-white transition-colors"
          >
            Adopter
          </Link>
        </div>
      </div>
    </header>
  );
}
