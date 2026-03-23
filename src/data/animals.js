// Images locales
import chien1 from "../../images/dogs/chien 1.jpg";
import chien2 from "../../images/dogs/chien 2.jpg";
import chien3 from "../../images/dogs/chien 3.webp";
import chien4 from "../../images/dogs/chien 4.webp";
import chien5 from "../../images/dogs/chien 5.jpg";
import chat1 from "../../images/cats/chat1.jpg";
import chat2 from "../../images/cats/chat2.jpg";
import chat3 from "../../images/cats/chat3.jpg";
import chat4 from "../../images/cats/chat4.jpg";
import chat5 from "../../images/cats/chat5.jpg";
import bird1 from "../../images/birds/bird1.jpg";
import bird2 from "../../images/birds/bird2.jpg";
import bird3 from "../../images/birds/bird3.jpg";
import poisson1 from "../../images/fishes/poisson1.jpg";
import poisson2 from "../../images/fishes/poisson2.jpg";
import poisson3 from "../../images/fishes/poisson3.jpg";
import lapin1 from "../../images/lapins/lapin1.jpg";
import lapin2 from "../../images/lapins/lapin2.jpg";
import lapin3 from "../../images/lapins/lapin3.jpg";

export const animals = [
  // ─── Chiens ───
  {
    id: 1,
    name: "Luna",
    species: "Chien",
    breed: "Golden Retriever",
    age: "2 ans",
    gender: "Femelle",
    size: "Grande",
    description: "Luna est une chienne douce et joueuse qui adore les enfants. Elle est parfaitement eduquee et adore les longues promenades au parc.",
    personality: ["Affectueuse", "Joueuse", "Calme"],
    image: chien1,
    featured: true,
  },
  {
    id: 2,
    name: "Bella",
    species: "Chien",
    breed: "Labrador",
    age: "3 ans",
    gender: "Femelle",
    size: "Grande",
    description: "Bella est une labrador pleine de vie qui adore nager et jouer a la balle. Elle est tres sociable avec les autres animaux.",
    personality: ["Energique", "Sociable", "Loyale"],
    image: chien2,
    featured: false,
  },
  {
    id: 3,
    name: "Max",
    species: "Chien",
    breed: "Berger Allemand",
    age: "4 ans",
    gender: "Male",
    size: "Grande",
    description: "Max est un berger allemand intelligent et protecteur. Il est tres obeissant et ferait un excellent compagnon pour une famille active.",
    personality: ["Intelligent", "Protecteur", "Loyal"],
    image: chien3,
    featured: false,
  },
  {
    id: 4,
    name: "Oscar",
    species: "Chien",
    breed: "Bouledogue francais",
    age: "1 an",
    gender: "Male",
    size: "Petite",
    description: "Oscar est un petit bouledogue plein de charme. Il adore les calins et s'adapte parfaitement a la vie en appartement.",
    personality: ["Calin", "Joueur", "Drole"],
    image: chien4,
    featured: false,
  },
  {
    id: 5,
    name: "Maya",
    species: "Chien",
    breed: "Border Collie",
    age: "2 ans",
    gender: "Femelle",
    size: "Moyenne",
    description: "Maya est une border collie vive et intelligente. Elle adore apprendre de nouveaux tours et a besoin de beaucoup d'exercice.",
    personality: ["Vive", "Intelligente", "Athletique"],
    image: chien5,
    featured: false,
  },

  // ─── Chats ───
  {
    id: 6,
    name: "Milo",
    species: "Chat",
    breed: "British Shorthair",
    age: "1 an",
    gender: "Male",
    size: "Moyenne",
    description: "Milo est un chat curieux et independant. Il adore observer le monde depuis la fenetre et ronronner sur vos genoux le soir.",
    personality: ["Curieux", "Independant", "Calin"],
    image: chat1,
    featured: true,
  },
  {
    id: 7,
    name: "Whiskers",
    species: "Chat",
    breed: "Maine Coon",
    age: "4 ans",
    gender: "Male",
    size: "Grande",
    description: "Whiskers est un majestueux Maine Coon au caractere doux. Il s'entend bien avec tout le monde et adore etre brosse.",
    personality: ["Doux", "Majestueux", "Patient"],
    image: chat2,
    featured: true,
  },
  {
    id: 8,
    name: "Cleo",
    species: "Chat",
    breed: "Siamois",
    age: "2 ans",
    gender: "Femelle",
    size: "Moyenne",
    description: "Cleo est une siamoise elegante et bavarde. Elle adore communiquer avec ses maitres et ne supporte pas la solitude.",
    personality: ["Elegante", "Bavarde", "Fidele"],
    image: chat3,
    featured: false,
  },
  {
    id: 9,
    name: "Felix",
    species: "Chat",
    breed: "Europeen tigre",
    age: "3 ans",
    gender: "Male",
    size: "Moyenne",
    description: "Felix est un chat europeen au caractere bien trempe. Chasseur dans l'ame, il adore aussi les siestes au soleil.",
    personality: ["Aventurier", "Independant", "Joueur"],
    image: chat4,
    featured: false,
  },
  {
    id: 10,
    name: "Nala",
    species: "Chat",
    breed: "Persan",
    age: "5 ans",
    gender: "Femelle",
    size: "Moyenne",
    description: "Nala est une persane douce et tranquille. Elle est ideale pour les personnes qui recherchent un compagnon calme et affectueux.",
    personality: ["Douce", "Tranquille", "Affectueuse"],
    image: chat5,
    featured: false,
  },

  // ─── Oiseaux ───
  {
    id: 11,
    name: "Rio",
    species: "Oiseau",
    breed: "Perruche ondulee",
    age: "6 mois",
    gender: "Male",
    size: "Petite",
    description: "Rio est un petit oiseau plein d'energie qui chante toute la journee. Il commence a apprendre quelques mots et adore la compagnie.",
    personality: ["Energique", "Social", "Chanteur"],
    image: bird1,
    featured: true,
  },
  {
    id: 12,
    name: "Coco",
    species: "Oiseau",
    breed: "Cacatoes",
    age: "3 ans",
    gender: "Femelle",
    size: "Moyenne",
    description: "Coco est une cacatoes affectueuse qui adore danser et imiter les sons. Elle a besoin de beaucoup d'attention et d'interaction.",
    personality: ["Affectueuse", "Drole", "Bavarde"],
    image: bird2,
    featured: false,
  },
  {
    id: 13,
    name: "Kiwi",
    species: "Oiseau",
    breed: "Inséparable",
    age: "1 an",
    gender: "Male",
    size: "Petite",
    description: "Kiwi est un inseparable colore et attachant. Il aime se poser sur l'epaule de son maitre et explorer la maison.",
    personality: ["Attachant", "Curieux", "Colore"],
    image: bird3,
    featured: false,
  },

  // ─── Poissons ───
  {
    id: 14,
    name: "Nemo",
    species: "Poisson",
    breed: "Poisson clown",
    age: "1 an",
    gender: "Male",
    size: "Petite",
    description: "Nemo est un magnifique poisson clown qui apportera vie et couleur a votre aquarium. Facile d'entretien, ideal pour les debutants.",
    personality: ["Vif", "Colore", "Facile"],
    image: poisson1,
    featured: false,
  },
  {
    id: 15,
    name: "Bulle",
    species: "Poisson",
    breed: "Combattant",
    age: "8 mois",
    gender: "Male",
    size: "Petite",
    description: "Bulle est un superbe combattant aux nageoires flamboyantes. Il est fascinant a observer et necessite un aquarium individuel.",
    personality: ["Elegant", "Solitaire", "Fascinant"],
    image: poisson2,
    featured: false,
  },
  {
    id: 16,
    name: "Coral",
    species: "Poisson",
    breed: "Guppy",
    age: "6 mois",
    gender: "Femelle",
    size: "Petite",
    description: "Coral est une guppy coloree et vive. Parfaite pour un aquarium communautaire, elle s'entend bien avec les autres poissons.",
    personality: ["Coloree", "Sociable", "Vive"],
    image: poisson3,
    featured: false,
  },

  // ─── Lapins ───
  {
    id: 17,
    name: "Cannelle",
    species: "Lapin",
    breed: "Belier nain",
    age: "1 an",
    gender: "Femelle",
    size: "Petite",
    description: "Cannelle est une adorable lapine belier aux longues oreilles tombantes. Elle adore etre calinee et explorer son environnement.",
    personality: ["Douce", "Curieuse", "Caline"],
    image: lapin1,
    featured: true,
  },
  {
    id: 18,
    name: "Flocon",
    species: "Lapin",
    breed: "Angora nain",
    age: "8 mois",
    gender: "Male",
    size: "Petite",
    description: "Flocon est un lapin angora au pelage soyeux. Tres docile, il se laisse facilement manipuler et adore les legumes frais.",
    personality: ["Docile", "Doux", "Gourmand"],
    image: lapin2,
    featured: false,
  },
  {
    id: 19,
    name: "Praline",
    species: "Lapin",
    breed: "Rex nain",
    age: "1 an",
    gender: "Femelle",
    size: "Petite",
    description: "Praline est une lapine rex au pelage veloute. Tres joueuse, elle adore faire des bonds et courir dans le jardin.",
    personality: ["Joueuse", "Energique", "Sociable"],
    image: lapin3,
    featured: false,
  },
];

export const species = ["Tous", "Chien", "Chat", "Oiseau", "Poisson", "Lapin"];

export const stats = [
  { label: "Animaux adoptes", value: "2,400+" },
  { label: "Familles heureuses", value: "1,800+" },
  { label: "Annees d'experience", value: "15+" },
  { label: "Especes disponibles", value: "50+" },
];

export const testimonials = [
  {
    name: "Marie Dupont",
    text: "Nous avons adopte Luna il y a 6 mois et elle fait partie de la famille. Le processus etait simple et l'equipe tres attentionnee.",
    animal: "Luna, Golden Retriever",
    rating: 5,
  },
  {
    name: "Thomas Martin",
    text: "Milo a transforme notre appartement en un foyer chaleureux. Merci AdoptAPet pour ce merveilleux compagnon !",
    animal: "Milo, British Shorthair",
    rating: 5,
  },
  {
    name: "Sophie Bernard",
    text: "L'equipe nous a parfaitement conseilles pour choisir l'animal adapte a notre mode de vie. Service exceptionnel !",
    animal: "Rio, Perruche",
    rating: 5,
  },
];
