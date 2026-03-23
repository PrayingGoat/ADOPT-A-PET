import { useState } from "react";
import { Send, CheckCircle, Info } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClasses =
    "w-full px-4 py-3 border border-warm-300 rounded-sm text-sm font-light focus:outline-none focus:border-forest-900 placeholder:text-warm-300 transition-colors bg-white";

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pt-10 pb-8 lg:pt-16 lg:pb-10 text-center">
        <h1 className="font-display text-4xl lg:text-6xl font-light text-forest-900 mb-4 animate-fade-up">
          Contactez-nous
        </h1>
        <p className="text-warm-500 max-w-md mx-auto font-light animate-fade-up delay-1">
          Une question sur un animal ? Envie de nous rendre visite ? Ecrivez-nous.
        </p>
      </div>

      <div className="max-w-[1080px] mx-auto px-6 lg:px-8 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 animate-fade-up">
            <div className="border border-warm-100 rounded-sm p-6 mb-6">
              <div className="flex gap-3 items-start">
                <Info size={18} strokeWidth={1.5} className="text-forest-900 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-forest-900 mb-2">
                    Projet de demonstration
                  </h3>
                  <p className="text-sm text-warm-500 font-light leading-relaxed">
                    Ce site est un projet portfolio realise par{" "}
                    <strong className="text-forest-900 font-medium">Fitiavana Ramahatratra</strong>.
                    Le formulaire ci-contre est une demonstration de l'interface — aucun
                    message n'est reellement envoye.
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-warm-100 rounded-sm p-6">
              <h3 className="text-sm font-medium text-forest-900 mb-3">
                Dans un contexte reel, cette section afficherait :
              </h3>
              <ul className="space-y-2 text-sm text-warm-500 font-light">
                <li>— L'adresse du magasin</li>
                <li>— Le numero de telephone</li>
                <li>— L'adresse email de contact</li>
                <li>— Les horaires d'ouverture</li>
                <li>— Une carte interactive</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 animate-fade-up delay-2">
            {submitted ? (
              <div className="border border-warm-100 rounded-sm p-12 text-center animate-scale-in">
                <CheckCircle
                  size={40}
                  strokeWidth={1.5}
                  className="mx-auto text-forest-900 mb-5"
                />
                <h2 className="font-display text-2xl font-light text-forest-900 mb-3">
                  Message envoye !
                </h2>
                <p className="text-warm-500 font-light max-w-sm mx-auto mb-8">
                  Merci pour votre message. Notre equipe vous repondra dans les
                  plus brefs delais.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-medium text-forest-900 underline underline-offset-4 hover:no-underline"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-forest-900 mb-2 font-medium">
                      Prenom
                    </label>
                    <input
                      type="text"
                      required
                      className={inputClasses}
                      placeholder="Votre prenom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-forest-900 mb-2 font-medium">
                      Nom
                    </label>
                    <input
                      type="text"
                      required
                      className={inputClasses}
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-forest-900 mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className={inputClasses}
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-forest-900 mb-2 font-medium">
                    Sujet
                  </label>
                  <select
                    required
                    className={inputClasses}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Choisir un sujet
                    </option>
                    <option>Demande d'adoption</option>
                    <option>Informations sur un animal</option>
                    <option>Conseil veterinaire</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-forest-900 mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    required
                    rows={6}
                    className={`${inputClasses} resize-none`}
                    placeholder="Dites-nous comment nous pouvons vous aider..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-expand border-2 border-forest-900 text-forest-900 px-8 py-3 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300 w-full flex items-center justify-center gap-2"
                >
                  Envoyer le message
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
