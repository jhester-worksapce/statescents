// Force scroll to top on refresh
window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});


// Navigation
const menuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
  menuButton.classList.toggle("open");
});
// Close mobile menu on link click
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
    menuButton.classList.remove("open");
  });
});

// Smoking Effects
const smokeContainer = document.querySelector(".smoke-container");

function updateProductImage(product) {
  const mainImage = document.getElementById("main-image");

  mainImage.src = product.image;

  // Clear previous smoke
  smokeContainer.innerHTML = "";

  // Smoke color (bright white for visibility)
  const smokeColor = product.mainAccords?.[0]?.color || "#060606";

  // Create 3 smoke layers
  for (let i = 0; i < 3; i++) {
    const smoke = document.createElement("div");
    smoke.className = `smoke delay-${i * 2000}`;
    smoke.style.background = `radial-gradient(circle, ${hexToRgba(smokeColor, 0.35)} 0%, rgba(0,0,0,0) 70%)`;
    smokeContainer.appendChild(smoke);
  }
}

// Utility: hex to rgba
function hexToRgba(hex, alpha = 1) {
  let r = 0,
    g = 0,
    b = 0;
  if (hex.startsWith("#")) {
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
      r = parseInt(hex[1] + hex[2], 16);
      g = parseInt(hex[3] + hex[4], 16);
      b = parseInt(hex[5] + hex[6], 16);
    }
  }
  return `rgba(${r},${g},${b},${alpha})`;
}

// updateProductImage({
//   image: ',/img/Morocco_-_StateScent.png',
//   mainAccords: [{ color: "#fdfdfd" }]
// });

// Hero & Banners
const heroBanners = [
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner-8-1769235641394.jpg",
    title: "Elegance in Every Drop",
    description:
      "Experience the pinnacle of luxury with our signature Extrait de Parfum collection. Crafted for those who demand excellence.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner-7-1769235641371.jpg",
    title: "Capture the Moment",
    description:
      "Fragrances that linger long after the night ends. Discover your signature scent in our curated world-inspired gallery.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner-6-1769235641348.jpg",
    title: "Radiate Confidence",
    description:
      "Bold, daring, and undeniably sophisticated. Our scents are designed to empower and inspire wherever you go.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner-5-1769235641348.jpg",
    title: "Timeless Allure",
    description:
      "A blend of traditional craftsmanship and modern vision. Scents that bridge heritage and contemporary luxury.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner-4-1769235641352.jpg",
    title: "Sensory Journey",
    description:
      "Embark on a olfactory voyage across the globe. Each bottle tells a story of a distant land and culture.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner3-1769235641356.jpg",
    title: "The Collection",
    description:
      "Five masterpiece fragrances, one standard of luxury. Find the one that speaks to your soul.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner2-1769235641355.jpg",
    title: "Worldly Scents",
    description:
      "From the deserts of Morocco to the streets of New York, our collection brings the world to your skin.",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2075011f-b719-4072-a446-5fac917ff515/banner-1-1769235641440.jpg",
    title: "Pure Perfection",
    description:
      "The essence of luxury bottled. High-concentration Extrait de Parfum for lasting impact and depth.",
  },
];

const heroContainer = document.getElementById("bannerSlider");
const heroTitleEl = document.getElementById("heroTitle");
const heroDescEl = document.getElementById("heroDesc");
const heroBtnEl = document.querySelector(".btn-primary");
const heroDotsContainer = document.getElementById("bannerDots");
const thumbRow = document.getElementById("thumbRow");

let currentHeroIndex = 0;
let heroTimer = null;

// Update Hero Content
function updateHero(index) {
  const banner = heroBanners[index];
  [heroTitleEl, heroDescEl, heroBtnEl].forEach((el) =>
    el?.classList.remove("fade-right"),
  );
  [heroTitleEl, heroDescEl, heroBtnEl].forEach((el) => void el?.offsetWidth);
  heroTitleEl.textContent = banner.title;
  heroDescEl.textContent = banner.description;
  [heroTitleEl, heroDescEl, heroBtnEl].forEach((el) =>
    el?.classList.add("fade-right"),
  );
  heroContainer.style.backgroundImage = `url(${banner.image})`;

  heroBanners.forEach((_, i) => {
    const dot = document.getElementById(`hero-dot-${i}`);
    const thumb = thumbRow.children[i];
    if (dot) dot.classList.toggle("active", i === index);
    if (thumb) thumb.classList.toggle("active", i === index);
  });
}

// Initialize Hero
function setupHero() {
  heroContainer.style.backgroundSize = "cover";
  heroContainer.style.backgroundPosition = "center";
  heroDotsContainer.innerHTML = "";
  thumbRow.innerHTML = "";

  heroBanners.forEach((banner, i) => {
    const dot = document.createElement("div");
    dot.className = "hero-dot";
    dot.id = `hero-dot-${i}`;
    dot.addEventListener("click", () => {
      currentHeroIndex = i;
      updateHero(currentHeroIndex);
    });
    heroDotsContainer.appendChild(dot);

    const thumb = document.createElement("img");
    thumb.className = "thumb-btn";
    thumb.src = banner.image;
    thumb.alt = banner.title;
    thumb.addEventListener("click", () => {
      currentHeroIndex = i;
      updateHero(currentHeroIndex);
    });
    thumbRow.appendChild(thumb);
  });

  updateHero(currentHeroIndex);
  startHeroAutoPlay();
}

function startHeroAutoPlay() {
  stopHeroAutoPlay();
  heroTimer = setInterval(() => {
    currentHeroIndex = (currentHeroIndex + 1) % heroBanners.length;
    updateHero(currentHeroIndex);
  }, 5000);
}

function stopHeroAutoPlay() {
  if (heroTimer) clearInterval(heroTimer);
}

heroContainer.addEventListener("mouseenter", stopHeroAutoPlay);
heroContainer.addEventListener("mouseleave", startHeroAutoPlay);

window.addEventListener("load", () => {
  setupHero();
});

const products = [
  {
    id: "morocco-swyi",
    name: "MOROCCO SWYI",
    image: "./img/Morocco - StateScent.png",
    description:
      "An opulent and mysterious fragrance inspired by the vibrant soul of Morocco. This extrait de parfum features a captivating blend of warm spices and deep resins, evoking the atmosphere of ancient souks at sunset.",
    mainAccords: [
      { name: "vanilla", percentage: 95, color: "#fefcbf" },
      { name: "sweet", percentage: 90, color: "#f56565" },
      { name: "amber", percentage: 75, color: "#d69e2e" },
      { name: "cinnamon", percentage: 70, color: "#ed8936" },
      { name: "warm spicy", percentage: 65, color: "#dd6b20" },
      { name: "powdery", percentage: 55, color: "#b2f5ea" },
      { name: "aromatic", percentage: 50, color: "#4fd1c5" },
      { name: "soft spicy", percentage: 45, color: "#fbd38d" },
      { name: "caramel", percentage: 40, color: "#f6ad55" },
    ],
    notes: {
      top: ["Pink Pepper", "Juniper", "Violet"],
      middle: ["Toffee", "Cinnamon", "Lavender", "Sage"],
      base: ["Vanilla", "Tonka Bean", "Amber", "Suede"],
    },
  },
  {
    id: "new-york-good-girl",
    name: "NEW YORK GOOD GIRL",
    image: "./img/NewYork.png",
    description:
      "A sophisticated and daring tribute to the energy of New York City. This fragrance balances luminous floral notes with dark, addictive components like cacao and coffee, capturing the essence of the modern woman.",
    mainAccords: [
      { name: "sweet", percentage: 92, color: "#f56565" },
      { name: "white floral", percentage: 88, color: "#ffffff" },
      { name: "warm spicy", percentage: 82, color: "#c05621" },
      { name: "vanilla", percentage: 78, color: "#fefcbf" },
      { name: "cacao", percentage: 70, color: "#975a5e" },
      { name: "amber", percentage: 65, color: "#d69e2e" },
      { name: "tuberose", percentage: 60, color: "#e6fffa" },
      { name: "woody", percentage: 55, color: "#8b7355" },
      { name: "almond", percentage: 50, color: "#fffff0" },
      { name: "powdery", percentage: 45, color: "#fdf2f2" },
    ],
    notes: {
      top: ["Almond", "Coffee", "Bergamot", "Lemon"],
      middle: [
        "Tuberose",
        "Jasmine Sambac",
        "Orange Blossom",
        "Orris",
        "Bulgarian Rose",
      ],
      base: [
        "Tonka Bean",
        "Cacao",
        "Vanilla",
        "Praline",
        "Sandalwood",
        "Musk",
        "Amber",
        "Cashmere Wood",
        "Cinnamon",
        "Patchouli",
        "Cedar",
      ],
    },
  },
  {
    id: "canada-sauv",
    name: "CANADA SAUV",
    image: "./img/Canada.png",
    description:
      "A crisp and invigorating scent inspired by the vast wilderness of Canada. Bold citrus notes meet aromatic lavender and rugged woody undertones for a fragrance that is both fresh and deeply grounding.",
    mainAccords: [
      { name: "fresh spicy", percentage: 95, color: "#84cc16" },
      { name: "amber", percentage: 80, color: "#b45309" },
      { name: "citrus", percentage: 75, color: "#facc15" },
      { name: "aromatic", percentage: 70, color: "#5eead4" },
      { name: "musky", percentage: 65, color: "#f3e8ff" },
      { name: "woody", percentage: 60, color: "#a1824a" },
      { name: "herbal", percentage: 55, color: "#bbf7d0" },
      { name: "lavender", percentage: 50, color: "#f5f3ff" },
      { name: "warm spicy", percentage: 45, color: "#f9a8d4" },
    ],
    notes: {
      top: ["Bergamot", "Reggio", "Pepper"],
      middle: [
        "Lavender",
        "Sichuan Pepper",
        "Pink Pepper",
        "Elemi",
        "Vetiver",
        "Patchouli",
        "Geranium",
      ],
      base: ["Ambroxan", "Cedar", "Labdanum"],
    },
  },
  {
    id: "new-zealand-libre",
    name: "NEW ZEALAND LIBRE",
    image: "./img/Newzealandlibre.png",
    description:
      "Embrace freedom with this luminous and airy fragrance. Inspired by the pristine landscapes of New Zealand, it combines grandiflorum jasmine with Moroccan orange blossom for a truly liberating experience.",
    mainAccords: [
      { name: "white floral", percentage: 96, color: "#eff6ff" },
      { name: "citrus", percentage: 85, color: "#fef08a" },
      { name: "lavender", percentage: 80, color: "#f3e8ff" },
      { name: "vanilla", percentage: 75, color: "#fef9c3" },
      { name: "aromatic", percentage: 70, color: "#99f6e4" },
      { name: "sweet", percentage: 65, color: "#fca5a5" },
      { name: "powdery", percentage: 60, color: "#ffedd5" },
      { name: "animalic", percentage: 55, color: "#b39c7d" },
      { name: "woody", percentage: 50, color: "#a8a29e" },
      { name: "fruity", percentage: 45, color: "#fda4af" },
    ],
    notes: {
      top: ["Lavender", "Mandarin Orange", "Black Currant", "Petitgrain"],
      middle: ["Lavender", "Orange Blossom", "Jasmine"],
      base: ["Madagascar Vanilla", "Musk", "Cedar", "Ambergris"],
    },
  },
  {
    id: "lebanon",
    name: "LEBANON",
    image: "./img/Lebanon.jpg",
    description:
      "A timeless fragrance capturing the rich heritage and cedar-scented air of Lebanon. A harmonious blend of tradition and modernity, perfect for those who appreciate elegance and depth.",
    mainAccords: [
      { name: "woody", percentage: 95, color: "#a1824a" },
      { name: "aromatic", percentage: 85, color: "#5eead4" },
      { name: "fresh spicy", percentage: 80, color: "#84cc16" },
      { name: "amber", percentage: 75, color: "#b45309" },
      { name: "citrus", percentage: 70, color: "#facc15" },
    ],
    notes: {
      top: ["Bergamot", "Cardamom", "Pink Pepper"],
      middle: ["Cedarwood", "Patchouli", "Rose"],
      base: ["Sandalwood", "Amber", "Musk"],
    },
  },
  {
    id: "niger-good-girl",
    name: "NIGER GOOD GIRL",
    image: "./img/NigerGoodGirl.JPG",
    description:
      "A mysterious and seductive fragrance that captures the essence of the night. Featuring deep cacao and roasted coffee notes, it is a fragrance for those who command attention.",
    mainAccords: [
      { name: "sweet", percentage: 94, color: "#f56565" },
      { name: "white floral", percentage: 86, color: "#ffffff" },
      { name: "warm spicy", percentage: 80, color: "#c05621" },
      { name: "vanilla", percentage: 76, color: "#fefcbf" },
      { name: "cacao", percentage: 72, color: "#975a5e" },
    ],
    notes: {
      top: ["Almond", "Coffee"],
      middle: ["Jasmine Sambac", "Tuberose"],
      base: ["Tonka Bean", "Cacao"],
    },
  },
  {
    id: "netherlands-swyi",
    name: "NETHERLANDS SWYI",
    image: "./img/Netherland.png",
    description:
      "A cozy and enchanting fragrance inspired by the canals and culture of the Netherlands. Warm vanilla and spicy cinnamon create a comforting yet sophisticated trail.",
    mainAccords: [
      { name: "vanilla", percentage: 95, color: "#fefcbf" },
      { name: "sweet", percentage: 90, color: "#f56565" },
      { name: "amber", percentage: 75, color: "#d69e2e" },
      { name: "cinnamon", percentage: 70, color: "#ed8936" },
      { name: "warm spicy", percentage: 65, color: "#dd6b20" },
    ],
    notes: {
      top: ["Pink Pepper", "Juniper"],
      middle: ["Toffee", "Cinnamon"],
      base: ["Vanilla", "Tonka Bean"],
    },
  },
  {
    id: "usa-libre",
    name: "USA LIBRE",
    image: "./img/USA - StateScent.png",
    description:
      "A free-spirited fragrance where white florals meet creamy vanilla and aromatic lavender. A complex, multi-faceted scent with a sweet and animalic edge.",
    mainAccords: [
      { name: "white floral", percentage: 100, color: "#f0f9ff" },
      { name: "citrus", percentage: 90, color: "#ffff00" },
      { name: "lavender", percentage: 85, color: "#f5f3ff" },
      { name: "vanilla", percentage: 80, color: "#fefcbf" },
      { name: "aromatic", percentage: 75, color: "#5eead4" },
      { name: "sweet", percentage: 70, color: "#f56565" },
      { name: "powdery", percentage: 65, color: "#ffedd5" },
      { name: "animalic", percentage: 60, color: "#78350f" },
      { name: "woody", percentage: 55, color: "#a8a29e" },
      { name: "fruity", percentage: 50, color: "#fb923c" },
    ],
    notes: {
      top: ["Mandarin Orange", "Lavender", "Black Currant", "Petitgrain"],
      middle: ["Jasmine", "Lavender", "Orange Blossom"],
      base: ["Madagascar Vanilla", "Cedar", "Ambergris", "Musk"],
    },
  },
  {
    id: "togo-valaya",
    name: "TOGO VALAYA",
    image: "./img/Togo.JPG",
    description:
      "A luminous and airy fragrance that captures the essence of white flowers and fresh citrus. Musk and ambroxan provide a clean, skin-like finish with sophisticated depth.",
    mainAccords: [
      { name: "musky", percentage: 100, color: "#e9d5ff" },
      { name: "citrus", percentage: 95, color: "#fef08a" },
      { name: "fresh", percentage: 90, color: "#bae6fd" },
      { name: "white floral", percentage: 85, color: "#f0f9ff" },
      { name: "aldehydic", percentage: 80, color: "#dbeafe" },
      { name: "powdery", percentage: 75, color: "#ffedd5" },
      { name: "woody", percentage: 70, color: "#a8a29e" },
      { name: "amber", percentage: 65, color: "#d97706" },
      { name: "fruity", percentage: 60, color: "#fb923c" },
      { name: "floral", percentage: 55, color: "#f472b6" },
    ],
    notes: {
      top: ["White Peach", "Bergamot", "Aldehydes", "Mandarin Orange"],
      middle: [
        "Petalia",
        "Lily-of-the-Valley",
        "Vetiver",
        "Nympheal",
        "Orange Blossom",
        "Mahonia",
      ],
      base: ["Musk", "Ambroxan", "Akigalawood", "Vanilla"],
    },
  },
  {
    id: "monaco-imagination",
    name: "MONACO IMAGINATION",
    image: "./img/Monaco.png",
    description:
      "An invigorating citrus-forward scent balanced by warm amber and spicy ginger. A modern interpretation of freshness with a sophisticated trail of black tea and rare woods.",
    mainAccords: [
      { name: "citrus", percentage: 100, color: "#ffff00" },
      { name: "amber", percentage: 85, color: "#d69e2e" },
      { name: "fresh", percentage: 80, color: "#bbf7ff" },
      { name: "fresh spicy", percentage: 75, color: "#84cc16" },
      { name: "warm spicy", percentage: 70, color: "#ea580c" },
      { name: "green", percentage: 65, color: "#4ade80" },
    ],
    notes: {
      top: ["Citron", "Calabrian Bergamot", "Sicilian Orange"],
      middle: ["Nigerian Ginger", "Tunisian Neroli", "Ceylon Cinnamon"],
      base: ["Chinese Black Tea", "Ambroxan", "Olibanum", "Guaiac Wood"],
    },
  },
  {
    id: "lebanon-valaya",
    name: "LEBANON VALAYA",
    image: "./img/Lebanon.PNG",
    description:
      "A delicate yet powerful blend of white florals and musky notes. Bright citrus and aldehydes create a sparkling opening that settles into a smooth, powdery wood base.",
    mainAccords: [
      { name: "musky", percentage: 100, color: "#e9d5ff" },
      { name: "citrus", percentage: 95, color: "#fef08a" },
      { name: "fresh", percentage: 90, color: "#bae6fd" },
      { name: "white floral", percentage: 85, color: "#f0f9ff" },
      { name: "aldehydic", percentage: 80, color: "#dbeafe" },
      { name: "powdery", percentage: 75, color: "#ffedd5" },
      { name: "woody", percentage: 70, color: "#a8a29e" },
      { name: "amber", percentage: 65, color: "#d97706" },
      { name: "fruity", percentage: 60, color: "#fb923c" },
      { name: "floral", percentage: 55, color: "#f472b6" },
    ],
    notes: {
      top: ["White Peach", "Bergamot", "Aldehydes", "Mandarin Orange"],
      middle: [
        "Petalia",
        "Lily-of-the-Valley",
        "Vetiver",
        "Nympheal",
        "Orange Blossom",
        "Mahonia",
      ],
      base: ["Musk", "Ambroxan", "Akigalawood", "Vanilla"],
    },
  },
  {
    id: "mali-sauv",
    name: "MALI SAUV",
    image: "./img/Mali.JPG",
    description:
      "A bold and rugged fragrance led by fresh spices and aromatic lavender. The dry down reveals a deep, masculine base of ambroxan, cedar, and smoky labdanum.",
    mainAccords: [
      { name: "fresh spicy", percentage: 100, color: "#84cc16" },
      { name: "amber", percentage: 85, color: "#d97706" },
      { name: "citrus", percentage: 80, color: "#ffff00" },
      { name: "aromatic", percentage: 75, color: "#5eead4" },
      { name: "musky", percentage: 70, color: "#e9d5ff" },
      { name: "woody", percentage: 65, color: "#a8a29e" },
      { name: "herbal", percentage: 60, color: "#a3e635" },
      { name: "lavender", percentage: 55, color: "#f5f3ff" },
      { name: "warm spicy", percentage: 50, color: "#ea580c" },
    ],
    notes: {
      top: ["Calabrian Bergamot", "Pepper"],
      middle: [
        "Sichuan Pepper",
        "Lavender",
        "Pink Pepper",
        "Vetiver",
        "Patchouli",
        "Geranium",
        "Elemi",
      ],
      base: ["Ambroxan", "Cedar", "Labdanum"],
    },
  },
  {
    id: "gabon-imagination",
    name: "GABON IMAGINATION",
    image: "./img/Gabon.JPG",
    description:
      "A vibrant and energetic composition dominated by sparkling citrus and green accords. Perfect for a refreshing and uplifting daily signature.",
    mainAccords: [
      { name: "citrus", percentage: 100, color: "#ffff00" },
      { name: "amber", percentage: 85, color: "#d69e2e" },
      { name: "fresh", percentage: 80, color: "#bbf7ff" },
      { name: "fresh spicy", percentage: 75, color: "#84cc16" },
      { name: "warm spicy", percentage: 70, color: "#ea580c" },
      { name: "green", percentage: 65, color: "#4ade80" },
    ],
    notes: {
      top: ["Citron", "Calabrian Bergamot", "Sicilian Orange"],
      middle: ["Nigerian Ginger", "Tunisian Neroli", "Ceylon Cinnamon"],
      base: ["Chinese Black Tea", "Ambroxan", "Olibanum", "Guaiac Wood"],
    },
  },
  {
    id: "alaska-blue-de-c",
    name: "ALASKA BLUE DE C",
    image: "./img/Alaska.png",
    description:
      "A sophisticated blend of refreshing citrus and deep woody notes. A timeless scent for the modern explorer.",
    mainAccords: [
      { name: "woody", percentage: 100, color: "#a8a29e" },
      { name: "citrus", percentage: 90, color: "#ffff00" },
      { name: "fresh spicy", percentage: 85, color: "#84cc16" },
      { name: "aromatic", percentage: 80, color: "#5eead4" },
      { name: "amber", percentage: 75, color: "#d97706" },
    ],
    notes: {
      top: [
        "Grapefruit",
        "Lemon",
        "Mint",
        "Pink Pepper",
        "Bergamot",
        "Aldehydes",
        "Coriander",
      ],
      middle: ["Ginger", "Nutmeg", "Jasmine", "Melon"],
      base: [
        "Incense",
        "Amber",
        "Cedar",
        "Sandalwood",
        "Patchouli",
        "Amberwood",
        "Labdanum",
      ],
    },
  },
  {
    id: "israel-acqua-di-gio",
    name: "ISRAEL ACQUA DI GIO",
    image: "./img/Israel.png",
    description:
      "A refreshing marine fragrance that evokes the spirit of the Mediterranean sea. Light, airy, and profoundly masculine.",
    mainAccords: [
      { name: "marine", percentage: 100, color: "#bae6fd" },
      { name: "aromatic", percentage: 90, color: "#5eead4" },
      { name: "citrus", percentage: 85, color: "#ffff00" },
      { name: "fresh spicy", percentage: 80, color: "#84cc16" },
      { name: "woody", percentage: 75, color: "#a8a29e" },
    ],
    notes: {
      top: ["Sea Notes", "Green Mandarin"],
      middle: ["Clary Sage", "Lavender", "Geranium"],
      base: ["Mineral notes", "Vetiver", "Patchouli"],
    },
  },
  {
    id: "japan-white-l",
    name: "JAPAN WHITE L",
    image: "./img/Japan.png",
    description:
      "A clean and minimalist composition featuring bright citrus and soft florals. A serene scent that lingers with a touch of leather and sweetness.",
    mainAccords: [
      { name: "woody", percentage: 100, color: "#78350f" },
      { name: "citrus", percentage: 95, color: "#ffff00" },
      { name: "aromatic", percentage: 90, color: "#52a18e" },
      { name: "yellow floral", percentage: 85, color: "#facc15" },
      { name: "tuberose", percentage: 80, color: "#f0fdf4" },
      { name: "fresh spicy", percentage: 75, color: "#a3e635" },
      { name: "white floral", percentage: 70, color: "#f8fafc" },
      { name: "leather", percentage: 65, color: "#a8a29e" },
      { name: "sweet", percentage: 60, color: "#f87171" },
      { name: "animalic", percentage: 55, color: "#b45309" },
    ],
    notes: {
      top: ["Bergamot", "Lemon", "Petitgrain"],
      middle: ["Tuberose", "Jasmine", "White Pepper"],
      base: ["Cedar", "Leather", "Musk"],
    },
  },
  {
    id: "hawaii-br-540",
    name: "HAWAII BR 540",
    image: "./img/Hawaii.png",
    description:
      "A luxurious and enchanting fragrance with a unique signature of saffron and cedarwood. Warm, sweet, and incredibly sophisticated.",
    mainAccords: [
      { name: "woody", percentage: 100, color: "#a8a29e" },
      { name: "amber", percentage: 95, color: "#d97706" },
      { name: "warm spicy", percentage: 90, color: "#ea580c" },
      { name: "fresh spicy", percentage: 85, color: "#84cc16" },
      { name: "aromatic", percentage: 80, color: "#5eead4" },
    ],
    notes: {
      top: ["Bitter Almond", "Saffron"],
      middle: ["Egyptian Jasmine", "Cedar", "Rose"],
      base: ["Ambergris", "Woody Notes", "Musk", "Caramel"],
    },
  },
  {
    id: "italy-eros",
    name: "ITALY EROS",
    image: "./img/Italy.png",
    description:
      "A passionate and vibrant fragrance that combines fresh mint with sweet vanilla. A bold statement of strength and desire.",
    mainAccords: [
      { name: "vanilla", percentage: 100, color: "#fefcbf" },
      { name: "aromatic", percentage: 95, color: "#a3d1c1" },
      { name: "green", percentage: 90, color: "#bef264" },
      { name: "fresh spicy", percentage: 85, color: "#94a3b8" },
      { name: "amber", percentage: 80, color: "#d97706" },
      { name: "sweet", percentage: 75, color: "#f472b6" },
      { name: "fruity", percentage: 70, color: "#fb7185" },
      { name: "citrus", percentage: 65, color: "#fde047" },
      { name: "woody", percentage: 60, color: "#a8a29e" },
      { name: "fresh", percentage: 55, color: "#bae6fd" },
    ],
    notes: {
      top: ["Mint", "Green Apple", "Lemon"],
      middle: ["Tonka Bean", "Ambroxan", "Geranium"],
      base: [
        "Madagascar Vanilla",
        "Virginian Cedar",
        "Atlas Cedar",
        "Vetiver",
        "Oakmoss",
      ],
    },
  },
  {
    id: "iceland-b-aqua",
    name: "ICELAND B AQUA",
    image: "./img/Iceland.png",
    description:
      "A crisp and invigorating aquatic scent inspired by northern waters. Pure freshness with a lingering woody trail.",
    mainAccords: [
      { name: "citrus", percentage: 100, color: "#ffff00" },
      { name: "marine", percentage: 95, color: "#bae6fd" },
      { name: "aromatic", percentage: 90, color: "#5eead4" },
      { name: "woody", percentage: 85, color: "#a8a29e" },
      { name: "fresh spicy", percentage: 80, color: "#84cc16" },
    ],
    notes: {
      top: ["Grapefruit", "Neroli", "Mandarin Orange", "Petitgrain"],
      middle: ["Water Notes", "Seaweed", "Rosemary"],
      base: ["Virginia Cedar", "Amber"],
    },
  },
  {
    id: "switzerland-eclat-women",
    name: "SWITZERLAND ECLAT WOMEN",
    image: "./img/Switzerland.png",
    description:
      "A delicate floral bouquet that captures the essence of spring. Fresh, green, and effortlessly elegant.",
    mainAccords: [
      { name: "floral", percentage: 100, color: "#f472b6" },
      { name: "fresh", percentage: 90, color: "#bae6fd" },
      { name: "green", percentage: 80, color: "#84cc16" },
    ],
    notes: {
      top: ["Green Lilac", "Tea Leaf", "Peony"],
      middle: ["Peach Blossom", "Wisteria", "Petitgrain", "Chinese Osmanthus"],
      base: ["Musk", "Cedar", "Amber"],
    },
  },
  {
    id: "norway-extreme",
    name: "NORWAY EXTREME",
    image: "./img/Norway.png",
    description:
      "A bold and unconventional scent featuring unique cactus juice and sharp citrus. Intense freshness meet warm spicy depth.",
    mainAccords: [
      { name: "citrus", percentage: 100, color: "#ffff00" },
      { name: "fresh spicy", percentage: 95, color: "#84cc16" },
      { name: "woody", percentage: 90, color: "#a8a29e" },
      { name: "aromatic", percentage: 85, color: "#5eead4" },
      { name: "green", percentage: 80, color: "#4ade80" },
      { name: "fresh", percentage: 75, color: "#bae6fd" },
      { name: "powdery", percentage: 70, color: "#ffedd5" },
      { name: "warm spicy", percentage: 65, color: "#ea580c" },
    ],
    notes: {
      top: ["Cactus Juice", "Calabrian Bergamot", "Pink Grapefruit"],
      middle: ["Guatemalan Cardamom", "Freesia", "Amber"],
      base: ["Haitian Vetiver", "Woodsy Notes", "Benzoin"],
    },
  },
  {
    id: "mexico-y-edp",
    name: "MEXICO Y EDP",
    image: "./img/Mexico.jpg",
    description:
      "A dynamic and refreshing blend that balances aromatic intensity with crisp spicy notes. A modern, woody fragrance with a vibrant fruity opening and a warm amber finish.",
    mainAccords: [
      { name: "aromatic", percentage: 100, color: "#10b981" },
      { name: "fresh spicy", percentage: 90, color: "#84cc16" },
      { name: "woody", percentage: 85, color: "#78350f" },
      { name: "fruity", percentage: 80, color: "#f97316" },
      { name: "amber", percentage: 75, color: "#b45309" },
    ],
    notes: {
      top: ["Ginger", "Bergamot", "Aldehydes"],
      middle: ["Sage", "Geranium", "Juniper Berries"],
      base: ["Amberwood", "Tonka Bean", "Cedar"],
    },
  },
  {
    id: "egypt-selena-g",
    name: "EGYPT SELENA G",
    image: "./img/Egypt.jpg",
    description:
      "An opulent and gourmand-driven fragrance that captures the essence of tropical fruits and indulgent sweetness. A rich, chocolatey base provides a deep and alluring foundation.",
    mainAccords: [
      { name: "fruity", percentage: 100, color: "#ef4444" },
      { name: "sweet", percentage: 95, color: "#f43f5e" },
      { name: "tropical", percentage: 90, color: "#eab308" },
      { name: "vanilla", percentage: 85, color: "#fef3c7" },
      { name: "chocolate", percentage: 80, color: "#451a03" },
    ],
    notes: {
      top: ["Pineapple", "Raspberry", "Peach", "Orange"],
      middle: ["Blackberry", "Freesia", "Musk"],
      base: ["Dark Chocolate", "Vanilla", "Coconut", "Amber"],
    },
  },
];

const reviews = [
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/619316757_775573071536161_4596965702548277015_n-1769182567199.jpg",
    user: "a**s",
    stars: 5,
    product: "Netherlands, 50ml",
    description:
      "Mabango at matagal mawala ang bango all goods den pate pic ni maam na freee napaka sexy",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/616553213_2068845897288090_5760807465398354203_n-1769182567203.jpg",
    user: "S**s",
    stars: 5,
    product: "Netherlands, 50ml",
    description: "Hindi masakit sa ilong at long lasting ang bango 💯",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/614258599_1679220733491582_8891248846317656319_n-1769182567290.jpg",
    user: "C**n",
    stars: 5,
    product: "Netherlands, 50ml",
    description:
      "Netherlands. Sobrang bango nya, Meron pah rin Yung Amoy nya kahit nababasa Ng tubig,, kukuha ulit Ako,,",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/614270892_784531531336981_4437907557032376258_n-1769182567267.jpg",
    user: "G**G",
    stars: 5,
    product: "Default (Mali)",
    description:
      "This is a nice perfume! I got really good compliments from the gym and in the office with this! 10/10 on the smell! The packaging (specially the bottle) is unique and beautiful, definitely feels premium without breaking the bank...",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/615067809_780499237654204_8293130251869555635_n-1769182567211.jpg",
    user: "R**l R**o A**o",
    stars: 5,
    product: "Default (Mali)",
    description:
      "Idol islandgirlyesha.... I love you na 😍 ang bango ng perfume mo na recieved ko agad ang bilis ng delivery well pack... Oorder ulit aq sau.... Add ko sa perfume collection ko 😊",
  },
  {
    image:
      "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/614690401_1215023950068421_4679190912194049790_n-1769182567207.jpg",
    user: "t**7",
    stars: 5,
    product: "Philippines, 50ml",
    description:
      "Grabi talaga solid ang bango niya, good product quality 👍👍👍 maraming Salamat po ❤️❤️",
  },
];

let currentIndex = 0;
let isDragging = false;
let startX = 0;
let currentX = 0;
let scrollLeft = 0;

function animatePercentage(barEl, textEl, target, duration = 1200) {
  let start = null;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function frame(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = easeOutCubic(progress);
    const value = Math.round(eased * target);

    barEl.style.width = value + "%";
    textEl.textContent = value + "%";

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

function updateProduct(index) {
  const product = products[index];
  const display = document.getElementById("product-display");

  // Fade effect
  display.style.opacity = "0";
  display.style.transform = "translateY(10px) scale(0.98)";

  setTimeout(() => {
    document.getElementById("bg-image").src = product.image;
    document.getElementById("main-image").src = product.image;
    document.getElementById("main-image").alt = product.name;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-desc").textContent = product.description;

    // Update Accords
    const accordsContainer = document.getElementById("accords-container");
    accordsContainer.innerHTML = "";

    product.mainAccords.forEach((accord, i) => {
      const div = document.createElement("div");
      div.className = "relative group";

      div.innerHTML = `
    <div class="flex justify-between items-end mb-1 px-1">
      <span class="text-xs font-medium uppercase tracking-widest text-zinc-300 group-hover:text-white transition-colors">
        ${accord.name}
      </span>
    </div>

    <div class="h-8 w-full bg-zinc-900 rounded-lg overflow-hidden border border-white/5">
      <div class="accord-bar h-full rounded-r-lg relative flex items-center px-4"
           style="width: 0%; background-color: ${accord.color}; box-shadow: 0 0 20px ${accord.color}20">
        <span class="percent-text text-[10px] font-black uppercase tracking-tighter ${
          accord.color === "#ffffff" ? "text-black" : "text-black/60"
        }">0%</span>
      </div>
    </div>
  `;

      accordsContainer.appendChild(div);

      const bar = div.querySelector(".accord-bar");
      const text = div.querySelector(".percent-text");

      // staggered + elegant
      setTimeout(
        () => {
          animatePercentage(bar, text, accord.percentage, 1200);
        },
        150 + i * 80,
      );
    });

    // Update Notes
    ["top", "middle", "base"].forEach((type) => {
      const container = document.getElementById(`${type}-notes`);
      container.innerHTML = "";
      product.notes[type].forEach((note) => {
        const span = document.createElement("span");
        span.className = "note-tag";
        span.textContent = note;
        container.appendChild(span);
      });
    });

    // Fade back in
    display.style.opacity = "1";
    display.style.transform = "translateY(0) scale(1)";
  }, 300);
}

let currentReviewIndex = 0;
let autoPlayTimer = null;

function setupReviews() {
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("indicator-dots");
  const carousel = document.getElementById("review-carousel");

  track.innerHTML = "";
  dotsContainer.innerHTML = "";

  // Dots
  reviews.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className =
      "h-1 w-2 bg-zinc-800 rounded-full transition-all duration-300";
    dot.id = `dot-${i}`;
    dotsContainer.appendChild(dot);
  });

  // Cards
  reviews.forEach((review) => {
    const card = document.createElement("div");
    card.className =
      "relative w-[85vw] max-w-[450px] aspect-[1275/841] shrink-0 group flex items-center justify-center";

    let starsHtml = "";
    for (let i = 0; i < review.stars; i++) {
      starsHtml += `<i data-lucide="star" class="w-3 h-3 md:w-4 md:h-4 fill-amber-500 text-amber-500"></i>`;
    }

    card.innerHTML = `
            <div class="absolute inset-0 z-30 pointer-events-none">
                <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/dd7c8074-2e48-45dd-aa10-965a12380706/Borders_For_Paper__Borders_And_Frames__Box_Design__-_Golden_Frame_Design_Png__Transparent_Png_1275x841__-_PngFind-removebg-preview-1769182529898.png"
                     class="w-full h-full object-contain scale-110">
            </div>

            <div class="relative w-[72%] h-[68%] overflow-hidden rounded-[4px] z-10 flex flex-col shadow-2xl">
                <div class="absolute inset-0 transition-all duration-700 opacity-0 group-hover:opacity-100">
                    <img src="${review.image}" class="w-full h-full object-contain">
                </div>

                <div class="relative z-20 flex flex-col h-full p-4 md:p-6 justify-center items-center text-center transition-all duration-500 group-hover:opacity-0 group-hover:blur-sm">
                    <div class="flex gap-1 mb-2">${starsHtml}</div>
                    <h4 class="text-white font-bold text-sm md:text-lg mb-1">${review.user}</h4>
                    <p class="text-amber-400 text-[10px] md:text-xs uppercase tracking-[0.2em] mb-3">${review.product}</p>
                    <p class="text-zinc-400 text-[10px] md:text-sm italic px-4 line-clamp-3">
                        "${review.description}"
                    </p>
                </div>
            </div>
        `;

    track.appendChild(card);
  });

  setupSwipe(carousel, track);
  updateDots();
  startAutoPlay();
}

let currentTranslate = 0;
let prevTranslate = 0;

function setupSwipe(carousel, track) {
  carousel.style.touchAction = "pan-y";

  carousel.addEventListener("pointerdown", (e) => {
    isDragging = true;
    startX = e.clientX;
    prevTranslate = currentTranslate;
    track.style.transition = "none";
    stopAutoPlay();
    carousel.setPointerCapture(e.pointerId);
    carousel.classList.add("cursor-grabbing");
  });

  carousel.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    currentTranslate = prevTranslate + diff;
    track.style.transform = `translateX(${currentTranslate}px)`;
  });

  carousel.addEventListener("pointerup", endSwipe);
  carousel.addEventListener("pointerleave", endSwipe);

  function endSwipe() {
    if (!isDragging) return;
    isDragging = false;
    carousel.classList.remove("cursor-grabbing");

    const moved = currentTranslate - prevTranslate;
    if (moved < -80 && currentReviewIndex < reviews.length - 1)
      currentReviewIndex++;
    if (moved > 80 && currentReviewIndex > 0) currentReviewIndex--;

    snapToReview(track);
    startAutoPlay();
  }
}

function getCardWidth() {
  const card = document.querySelector("#carousel-track > div");
  return card ? card.offsetWidth + 32 : 0;
}

function snapToReview(track) {
  const cardWidth = getCardWidth();
  currentTranslate = -currentReviewIndex * cardWidth;
  track.style.transition = "transform 0.4s ease";
  track.style.transform = `translateX(${currentTranslate}px)`;
  updateDots();
}

function updateDots() {
  reviews.forEach((_, i) => {
    const dot = document.getElementById(`dot-${i}`);
    if (!dot) return;
    if (i === currentReviewIndex) {
      dot.style.width = "2rem";
      dot.style.backgroundColor = "#fbbf24";
    } else {
      dot.style.width = "0.5rem";
      dot.style.backgroundColor = "#27272a";
    }
  });
}

function startAutoPlay() {
  stopAutoPlay();
  autoPlayTimer = setInterval(() => {
    currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
    snapToReview(document.getElementById("carousel-track"));
  }, 4000);
}

function stopAutoPlay() {
  if (autoPlayTimer) clearInterval(autoPlayTimer);
}

// Helper function to get current transform value
function getCurrentTransform(element) {
  const style = window.getComputedStyle(element);
  const matrix = new DOMMatrix(style.transform);
  return matrix.m41; // This is the translateX value
}

function updateDots() {
  reviews.forEach((_, i) => {
    const dot = document.getElementById(`dot-${i}`);
    if (dot) {
      if (i === currentReviewIndex) {
        dot.style.width = "2rem";
        dot.style.backgroundColor = "#fbbf24";
      } else {
        dot.style.width = "0.5rem";
        dot.style.backgroundColor = "#27272a";
      }
    }
  });
}

// Navigation controls for products
document.getElementById("prev-btn").onclick = () => {
  currentIndex = (currentIndex - 1 + products.length) % products.length;
  updateProduct(currentIndex);
};

document.getElementById("next-btn").onclick = () => {
  currentIndex = (currentIndex + 1) % products.length;
  updateProduct(currentIndex);
};

// Initialize
window.addEventListener("load", () => {
  updateProduct(0);
  setupReviews();
  setupHero();
  lucide.createIcons();
});
