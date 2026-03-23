import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, CheckCircle, ImagePlus, Loader2 } from "lucide-react";
import { uploadImage, addAnimal } from "../lib/animals";

const speciesOptions = ["Chien", "Chat", "Oiseau", "Poisson", "Lapin", "Autre"];
const sizeOptions = ["Petite", "Moyenne", "Grande"];
const genderOptions = ["Male", "Femelle"];

export default function Publish() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!imageFile) return;

    setLoading(true);
    try {
      const formData = new FormData(e.target);
      const { url, path } = await uploadImage(imageFile);

      const personality = formData
        .get("personality")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      await addAnimal({
        name: formData.get("name"),
        species: formData.get("species"),
        breed: formData.get("breed"),
        age: formData.get("age"),
        gender: formData.get("gender"),
        size: formData.get("size"),
        description: formData.get("description"),
        personality,
        image: url,
        imagePath: path,
        author: formData.get("author"),
        source: "community",
      });

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Une erreur est survenue. Veuillez reessayer.");
    } finally {
      setLoading(false);
    }
  }

  const inputClasses =
    "w-full px-4 py-3 border border-warm-300 rounded-sm text-sm font-light focus:outline-none focus:border-forest-900 placeholder:text-warm-300 transition-colors bg-white";

  return (
    <div className="pt-16 lg:pt-20">
      <div className="max-w-[720px] mx-auto px-6 lg:px-8 py-10 lg:py-16">
        <h1 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-3 animate-fade-up text-center">
          Publier un animal
        </h1>
        <p className="text-warm-500 font-light text-center mb-12 animate-fade-up delay-1">
          Proposez un animal a l'adoption et aidez-le a trouver une famille.
        </p>

        {submitted ? (
          <div className="border border-warm-100 rounded-sm p-12 text-center animate-scale-in">
            <CheckCircle size={40} strokeWidth={1.5} className="mx-auto text-forest-900 mb-5" />
            <h2 className="font-display text-2xl font-light text-forest-900 mb-3">
              Annonce publiee !
            </h2>
            <p className="text-warm-500 font-light max-w-sm mx-auto mb-8">
              Votre animal est maintenant visible dans la section communaute.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate("/communaute")}
                className="border-2 border-forest-900 text-forest-900 px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
              >
                Voir la communaute
              </button>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setPreview(null);
                  setImageFile(null);
                }}
                className="text-sm text-warm-500 hover:text-forest-900 transition-colors underline underline-offset-4"
              >
                Publier un autre
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 animate-fade-up delay-2">
            {/* Image upload */}
            <div>
              <label className="block text-sm text-forest-900 mb-2 font-medium">
                Photo de l'animal *
              </label>
              <label className="block cursor-pointer">
                {preview ? (
                  <div className="relative group">
                    <img
                      src={preview}
                      alt="Apercu"
                      className="w-full max-h-80 object-contain rounded-sm border border-warm-100"
                    />
                    <div className="absolute inset-0 bg-forest-900/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm flex items-center justify-center">
                      <span className="text-white text-sm font-medium">Changer l'image</span>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-warm-300 rounded-sm p-12 text-center hover:border-forest-900 transition-colors">
                    <ImagePlus size={32} strokeWidth={1.5} className="mx-auto text-warm-300 mb-3" />
                    <p className="text-sm text-warm-500 font-light">
                      Cliquez pour ajouter une photo
                    </p>
                    <p className="text-xs text-warm-300 mt-1">JPG, PNG, WebP</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  required
                />
              </label>
            </div>

            {/* Name + Species */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Nom de l'animal *
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  className={inputClasses}
                  placeholder="Ex: Luna"
                />
              </div>
              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Espece *
                </label>
                <select name="species" required className={inputClasses} defaultValue="">
                  <option value="" disabled>Choisir</option>
                  {speciesOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Breed + Age */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Race *
                </label>
                <input
                  name="breed"
                  type="text"
                  required
                  className={inputClasses}
                  placeholder="Ex: Golden Retriever"
                />
              </div>
              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Age *
                </label>
                <input
                  name="age"
                  type="text"
                  required
                  className={inputClasses}
                  placeholder="Ex: 2 ans"
                />
              </div>
            </div>

            {/* Gender + Size */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Genre *
                </label>
                <select name="gender" required className={inputClasses} defaultValue="">
                  <option value="" disabled>Choisir</option>
                  {genderOptions.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-forest-900 mb-2 font-medium">
                  Taille *
                </label>
                <select name="size" required className={inputClasses} defaultValue="">
                  <option value="" disabled>Choisir</option>
                  {sizeOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Personality */}
            <div>
              <label className="block text-sm text-forest-900 mb-2 font-medium">
                Traits de personnalite *
              </label>
              <input
                name="personality"
                type="text"
                required
                className={inputClasses}
                placeholder="Ex: Affectueux, Joueur, Calme"
              />
              <p className="text-xs text-warm-300 mt-1.5">Separez les traits par des virgules</p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-forest-900 mb-2 font-medium">
                Description *
              </label>
              <textarea
                name="description"
                required
                rows={4}
                className={`${inputClasses} resize-none`}
                placeholder="Decrivez l'animal, son caractere, ses habitudes..."
              />
            </div>

            {/* Author */}
            <div>
              <label className="block text-sm text-forest-900 mb-2 font-medium">
                Votre nom
              </label>
              <input
                name="author"
                type="text"
                className={inputClasses}
                placeholder="Ex: Marie"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 border-2 border-forest-900 text-forest-900 px-8 py-3.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Publication en cours...
                </>
              ) : (
                <>
                  <Upload size={16} />
                  Publier l'annonce
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
