// ─────────────────────────────────────────────────────────────
// Données centralisées des projets (utilisées par works.html et project.html)
//
// Pour ajouter un projet : une ligne ici, c'est tout.
//   id     : identifiant dans l'URL (project.html?p=<id>) ET préfixe des images
//   images : nombre d'images → Images projets/<id>-1.jpg … <id>-N.jpg
//            (+ <id>-N-o.jpg pour le survol et <id>-N-m.jpg pour la miniature, sur works.html)
//            exemple de nom d'image : cine-club-1 (id = cine-club, N = 1), cine-club-1-o (image de survol qui correspond à cine-club-1)
// La lettre du glyphe (a, b, c…) suit l'ordre de la liste.
// ─────────────────────────────────────────────────────────────
const PROJECTS = [
  { id: "cine-club", title: "Programme Ciné Club",   category: "Editorial design",           date: "10/2024",    images: 5,
    text: "A leaflet for the Ciné Club of the Léonard de Vinci high school, which shows classic films every two weeks. \nThe layout borrows from old newspapers: each film is an article, set in columns. Blurry textures recall the camera's focus. \nPrinted in grayscale on A4, for the 2024/2025 school year."  },
  { id: "miels",     title: "Les miels de Plœmeur",  category: "Packaging",       date: "Since 2023", images: 5,
    text: "A label system for the honey, jams and candies I produce with my father, who is a beekeeper like me, in Ploemeur, Brittany. \nEach harvest has its own flavors and colors, so each variety gets its own color, used with black and white. The logotype joins the Breton ermine and the honeycomb hexagon: local, elegant and handmade." },
  { id: "ecoseed",   title: "Eco Seed",              category: "Packaging",       date: "05/2024",    images: 5,
    text: "Packaging for Eco Seed, a fictional brand of home gardening seeds. \nEach plant type has its own number of branches: three for vegetables, four for fruits, five for flowers. Each package takes the typical color of its plant. Layers of wavy shapes and patterns suggest a living landscape, full of growth and energy."  },
  { id: "jazz",      title: "Récit de formes",       category: "Experimental publication",        date: "03/2026",    images: 5,
    text: "A leporello (accordion book) made during a two-day workshop with Florence Boudet. \nFrom the lyrics of Claude Nougaro's Le jazz et la java, I created 26 shapes on stencils and stamps, one per letter. They are inspired by small details of drums, guitar and saxophone, and build the story as the book unfolds."  },
  { id: "lab",       title: "Lycée Adeline Boutain", category: "Visual identity", date: "03/2025",    images: 3,
    text: "A new visual identity for the Adeline Boutain high school in Saint-Gilles-Croix-de-Vie, on the Vendée coast. \nThe logo is inspired by maritime flags and joins the initials A and B. Its tilt suggests wind and movement. The palette pairs a bright orange, for the tile roofs and the warm wood of the building, with a sky blue, for the nearby ocean."  },
  { id: "joa",       title: "JOA!",                  category: "Visual identity", date: "08/2024",    images: 4,
    text: "JOA! is a warm and relaxed world inspired by Mid-Century Modern style. \nExpressive colors and a unique graphic direction run across many media, from graphic design to set design and photography, for an immersive, playful and carefree experience."  },
  { id: "memoire",   title: "Système Vivant",        category: "Editorial design",         date: "11/2025",    images: 5,
    text: "My DN MADe thesis (a 3-year French design degree) on flexible visual identities in institutions. \nIt asks how modular graphic systems can stay consistent, work across media and remain readable for different audiences. \nThe book uses two papers and two formats, one for text and one for images, so each part is framed by the references it discusses."  },
  { id: "romarik",   title: "Romarik",               category: "Experimental publication",            date: "03/2026",    images: 5,
    text: "An experimental publication that brings together a type specimen, photographs and theory. \nIt starts from Romarik, a typeface first designed for a rebranding of the Natural History Museum of Nantes. I set its heavy, monumental letters against animal images from a 1973 book and ideas from radical feminism. Shapes, colors and layout create shifts in meaning between nature, culture and gender."  },
  { id: "chainette",   title: "Chaînette",               category: "Typeface",            date: "09/2025",    images: 3,
    text: "Chaînette is a typeface drawn in one continuous line, like handwriting, sewing and craft. \nIt is a sensitive, expressive writing that tries to weave emotions through the handmade way it is built."  },
  { id: "jazzdor",   title: "Jazzdor",               category: "Visual identity",            date: "05/2026",    images: 5,
    text: "A new visual identity for Jazzdor, a Strasbourg association that supports contemporary jazz, in a key year with a new director. \nThe system is a set of tools and shapes built on mixing different elements. It shows the tension between variety and unity, and, being generative, it encourages improvisation and experimentation."  },
  { id: "normographe",   title: "Normographe",               category: "Typeface",            date: "03/2026",    images: 5,
    text: "A laser-cut typographic stencil (a normograph) made for the Jazzdor identity. \nIt lets me draw the outlines of letters, accented letters and punctuation for large cut-paper compositions, later reused for posters, signage and booklets. \nThe typeface is geometric and sans serif, to keep the tool as simple as possible. It is inspired by Joseph A. David's universal stencil plate, from 1876."  },
  { id: "kit-formation",   title: "Kit formation",               category: "Editorial design",            date: "06/2025",    images: 3,
    text: "A teaching kit for middle school students, made for the DRAFPIC, the regional education office for vocational training, to show them metalworking careers in a new light. \nBuilt from a prototype tested in schools and research with the vocational school ARAGO, it pairs wobbly hand-drawn lines and bright colors with clean pictograms and type. A short guide makes it usable alone."  },
  { id: "koshaku",   title: "Koshaku",               category: "Experimental publication",            date: "05/2024",    images: 5,
    text: "A booklet told like a fairy tale, in a dreamlike and mysterious world. \nThe irregular handwriting makes it feel like a travel journal written by its hero, Koshaku. Ink lines and watercolor patches give the images a living, unreal look. The pages are fragmented and non-linear, like a folded map to unfold and explore, echoing a wild nature beyond human logic. Readers piece together Koshaku's journey step by step."  },
  { id: "partitions",   title: "Partitions",               category: "Experimental publication",            date: "03/2026",    images: 5,
    text: "A leporello (accordion book) printed in grayscale for my design degree final project, which explores contemporary jazz and improvised, experimental music, with a focus on glitch. \nBroken horizontal lines, first painted with a brush and then scanned, are transformed in Photoshop. They create rhythms and vibrations that suggest sound and improvisation."  },
  { id: "tout-peut-soublier",   title: "Tout peut s'oublier",               category: "Object design",            date: "11/2023",    images: 3,
    text: "A book display for the school library of the Léonard de Vinci high school, made to spark students' curiosity about a lesser-known contemporary French book. \nIt stages the tension between France and Japan, the two worlds that divide the main character. Illustrations printed on colored paper are layered on transparent plexiglass plates, so the scenes of the story appear one behind the other."  },
  { id: "kit-culinaire",   title: "Kit culinaire",               category: "Packaging",            date: "11/2025",    images: 5,
    text: "Themed cooking kits for iRASSHAi, a Japanese restaurant, grocery and café-bar in the heart of Paris. Each kit is inspired by a region of Japan and offers a complete cooking ritual in one package. \nThe design borrows from Japanese stationery, with bands of colorful patterns applied like masking tape, for clean, playful and easy-to-approach packaging."  },
  { id: "étude-automne",   title: "Étude d'Automne",               category: "Experimental publication",            date: "11/2026",    images: 5,
    text: "A series of A5 cards made after a trip to Auvergne during the autumn holidays. \nOn the front, watercolors of the natural landscape, especially leaves, range from realistic to abstract. On the back, captioned photos let you follow the trip again, while the words of Mallarmé's poem Soupir move across the page."  },
  ];

// Chemin d'une image : imgSrc("miels", 2)      → "Images projets/miels-2.jpg"
//                      imgSrc("miels", 2, "o") → "Images projets/miels-2-o.jpg"  (couleur orange au survol)
//                      imgSrc("miels", 2, "m") → "Images projets/miels-2-m.jpg"  (miniature)
function imgSrc(id, n, variant = "") {
  return `Images projets/${id}-${n}${variant ? "-" + variant : ""}.jpg`;
}

// Petit utilitaire de création d'éléments : el("div", "classe", "texte")
function el(tag, className, text) {
  // Crée l'élément en mémoire, il n'est pas encore dans la page
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
