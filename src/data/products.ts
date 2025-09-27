import ganesha1 from "@/assets/miraclestonex_images_backup/ganesha.jpg";
import ganesha2 from "@/assets/miraclestonex_images_backup/ganesha idol decorate2.webp";
import ganesha3 from "@/assets/miraclestonex_images_backup/ganesha-black-marble.jpg";
import shiva1 from "@/assets/miraclestonex_images_backup/hindu-god-shiva-sitting-on-a-throne.jpg";
import buddha1 from "@/assets/miraclestonex_images_backup/buddha 2.jpg";
import buddha2 from "@/assets/miraclestonex_images_backup/buddha-elephant-ganesh -sculpture3.webp";
import krishna1 from "@/assets/miraclestonex_images_backup/gods krishna.jpg";
import durga1 from "@/assets/miraclestonex_images_backup/durga-goddess-of-power-and-victory-seated-on-a-white-lion.jpg";
import dancing1 from "@/assets/miraclestonex_images_backup/dancing-girl-1.webp";
import dancing2 from "@/assets/miraclestonex_images_backup/dancing-girl-2.webp";
import fountain1 from "@/assets/miraclestonex_images_backup/beautiful-white-fountain-with-three-levels.webp";
import fountain2 from "@/assets/miraclestonex_images_backup/grey-white-fountain.webp";
import dining1 from "@/assets/miraclestonex_images_backup/dining table-marble.webp";
import dining2 from "@/assets/miraclestonex_images_backup/dining table furniture.webp";
import vase1 from "@/assets/miraclestonex_images_backup/beautiful-marble-vase.webp";
import washbasin1 from "@/assets/miraclestonex_images_backup/black-marble-washbasin.webp";
import wallArt1 from "@/assets/miraclestonex_images_backup/acrylic-decorative-wall-hanging-with-geometric-shapes.webp";
import wallArt2 from "@/assets/miraclestonex_images_backup/acrylic-frame-light-wall-hanging-decor.webp";
import wallArtAcrylic from "@/assets/miraclestonex_images_backup/acrylic-glass-decorative-frame.webp";
import washbasinGrey from "@/assets/miraclestonex_images_backup/washbasin grey.webp";
import luxuryFountain from "@/assets/miraclestonex_images_backup/luxury-waterfall-fountain.webp";
import waterfallWhite1 from "@/assets/miraclestonex_images_backup/waterfall-marble-white1.webp";
import vase3 from "@/assets/miraclestonex_images_backup/vase-3.webp";
import pendant from "@/assets/miraclestonex_images_backup/pendant.webp";
import fengShui from "@/assets/miraclestonex_images_backup/feng-shui-wall-decoration.webp";
import ganeshDecor from "@/assets/miraclestonex_images_backup/ganesh-decor.jpg";
import whiteGanesha from "@/assets/miraclestonex_images_backup/white-ganesha-sculpture.jpg";
import whiteMarbleTable from "@/assets/miraclestonex_images_backup/white marble table.jpg";
import tableMarbleWhite from "@/assets/miraclestonex_images_backup/table-marble-white.jpg";
import templeBrown from "@/assets/miraclestonex_images_backup/beautiful-brown-temple.webp";
import pedestalBlue from "@/assets/miraclestonex_images_backup/beautiful-white-pedestal-with-blue-geometric-shapes.webp";
import pedestalRings from "@/assets/miraclestonex_images_backup/beautiful-white-pedestal-with-rings.webp";
import interiorHall from "@/assets/miraclestonex_images_backup/interior-of-a-modern-building-with-sculptures-and-staircases.jpg";

export type ProductCategory =
  | "religious"
  | "custom"
  | "fountains"
  | "furniture"
  | "decor"
  | "architectural"
  | "lighting";

export interface ProductSpec {
  height?: string;
  width?: string;
  depth?: string;
  weight?: string;
  material: string;
  finish?: string;
  origin?: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  priceLabel?: string; // e.g., "Price on Request"
  shortDescription: string;
  description: string;
  specs: ProductSpec;
  variants?: {
    sizes?: string[];
    finishes?: string[];
  };
  images: string[];
  features?: string[];
  leadTime?: string; // e.g., "2–4 weeks"
  madeToOrder?: boolean;
  sku?: string;
  rating?: number; // 0–5
  reviewsCount?: number;
  tags?: string[];
}

export const categoryLabel: Record<ProductCategory, string> = {
  religious: "Religious Statues",
  custom: "Custom Sculptures",
  fountains: "Fountains",
  furniture: "Furniture",
  decor: "Decorative Art",
  architectural: "Architectural Elements",
  lighting: "Lighting",
};

export const products: Product[] = [
  {
    id: 1,
    slug: "lord-ganesha-premium-marble",
    name: "Lord Ganesha – Premium Marble",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Magnificent hand-carved Ganesha embodying wisdom and prosperity.",
    description:
      "Crafted from premium Makrana marble, this Lord Ganesha sculpture radiates divine grace with intricate hand-carved details. A timeless centerpiece for homes, temples, and luxury interiors.",
    specs: {
      height: "24–60 in (custom)",
      material: "Makrana White Marble",
      finish: "Hand-polished, satin sheen",
      origin: "Rajasthan, India",
    },
    variants: {
      sizes: ["24 in", "36 in", "48 in", "60 in"],
      finishes: ["Natural White", "Antique Wash", "Gold Accents"],
    },
    images: [ganesha1, ganesha2, ganesha3],
    features: [
      "Intricate jewelry and crown work",
      "Traditional iconography with modern precision",
      "Premium stone selection",
    ],
    leadTime: "3–6 weeks",
    madeToOrder: true,
    sku: "DI-GAN-PRM-01",
    rating: 4.9,
    reviewsCount: 37,
    tags: ["ganesha", "makrana", "temple", "divine"],
  },
  {
    id: 2,
    slug: "lord-shiva-throne",
    name: "Lord Shiva on Throne",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Majestic Shiva statue seated on an ornate throne.",
    description:
      "A powerful depiction of Lord Shiva, meticulously carved with serene expression and symbolic elements. Ideal for spiritual spaces and statement luxury interiors.",
    specs: {
      height: "30–72 in (custom)",
      material: "Makrana/Italian Marble",
      finish: "Gloss polish",
      origin: "India",
    },
    variants: {
      sizes: ["30 in", "48 in", "60 in", "72 in"],
      finishes: ["Natural", "Matte", "High Gloss"],
    },
    images: [shiva1, ganesha3, ganesha2],
    features: ["Royal throne design", "Detailed trishul", "Meditative aura"],
    leadTime: "4–8 weeks",
    madeToOrder: true,
    sku: "DI-SHV-THR-02",
    rating: 4.8,
    reviewsCount: 22,
    tags: ["shiva", "throne", "divine"],
  },
  {
    id: 3,
    slug: "lord-krishna-divine",
    name: "Lord Krishna – Divine Flute",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Exquisite Krishna statue capturing eternal charm.",
    description:
      "A graceful portrayal of Lord Krishna with flute, accentuated with delicate carving and balanced proportions for an ethereal presence.",
    specs: {
      height: "24–60 in (custom)",
      material: "Fine Marble",
      finish: "Hand-polished",
      origin: "India",
    },
    variants: {
      sizes: ["24 in", "36 in", "48 in", "60 in"],
      finishes: ["Natural", "Gold Accents"],
    },
    images: [krishna1, ganesha2, buddha2],
    features: ["Flute & peacock detail", "Divine proportions", "Premium finish"],
    leadTime: "3–5 weeks",
    madeToOrder: true,
    sku: "DI-KRS-DVN-03",
    rating: 4.9,
    reviewsCount: 19,
    tags: ["krishna", "divine", "flute"],
  },
  {
    id: 4,
    slug: "buddha-enlightenment",
    name: "Buddha – Enlightenment Pose",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Serene Buddha statue in lotus meditation pose.",
    description:
      "Bring calm to any space with this meditative Buddha sculpture. Minimal yet profound details create a powerful zen presence.",
    specs: {
      height: "18–48 in (custom)",
      material: "Makrana/Italian Marble",
      finish: "Honed or Polished",
      origin: "India",
    },
    variants: { sizes: ["18 in", "24 in", "36 in", "48 in"], finishes: ["Honed", "Polished"] },
    images: [buddha1, buddha2, ganesha1],
    features: ["Lotus pedestal", "Peaceful expression", "Refined polish"],
    leadTime: "2–4 weeks",
    madeToOrder: true,
    sku: "DI-BDH-ENL-04",
    rating: 4.7,
    reviewsCount: 28,
    tags: ["buddha", "zen", "lotus"],
  },
  {
    id: 5,
    slug: "maa-durga-warrior-goddess",
    name: "Maa Durga – Warrior Goddess",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Dynamic portrayal of strength and grace.",
    description:
      "An artistic representation of Maa Durga featuring exquisite posture and divine attributes—crafted to inspire power and devotion.",
    specs: {
      height: "24–60 in (custom)",
      material: "Premium Marble",
      finish: "Semi-gloss",
      origin: "India",
    },
    variants: { sizes: ["24 in", "36 in", "48 in"], finishes: ["Natural", "Antique"] },
    images: [durga1, ganesha1, buddha2],
    features: ["Expressive detailing", "Dynamic posture", "Premium polish"],
    leadTime: "4–7 weeks",
    madeToOrder: true,
    sku: "DI-DRG-WAR-05",
    rating: 4.8,
    reviewsCount: 14,
    tags: ["durga", "goddess", "divine"],
  },
  {
    id: 6,
    slug: "dancing-goddess-custom-sculpture",
    name: "Dancing Goddess – Custom Sculpture",
    category: "custom",
    priceLabel: "Price on Request",
    shortDescription: "Graceful feminine energy in motion.",
    description:
      "A bespoke sculpture capturing fluid movement and elegance. Tailored to your space, pose, and finish preferences.",
    specs: {
      height: "24–72 in (custom)",
      material: "Italian/Carrara/Makrana",
      finish: "Custom finishes available",
      origin: "India",
    },
    variants: { sizes: ["24 in", "36 in", "60 in"], finishes: ["Honed", "Polished", "Gold Accents"] },
    images: [dancing1, dancing2, buddha1],
    features: ["Dynamic pose", "Flowing drapery", "Artisanal carving"],
    leadTime: "5–9 weeks",
    madeToOrder: true,
    sku: "DI-CST-DAN-06",
    rating: 4.9,
    reviewsCount: 11,
    tags: ["custom", "dance", "goddess"],
  },
  {
    id: 7,
    slug: "white-marble-fountain",
    name: "White Marble Fountain",
    category: "fountains",
    priceLabel: "Price on Request",
    shortDescription: "Elegant multi-tier fountain for gardens and courtyards.",
    description:
      "A statement water feature with soft cascades and timeless beauty. Designed for outdoor luxury and serene ambiance.",
    specs: {
      height: "48–96 in (custom)",
      material: "White Marble",
      finish: "Weather-resistant polish",
      origin: "India",
    },
    variants: { sizes: ["48 in", "72 in", "96 in"], finishes: ["Natural", "Polished"] },
    images: [fountain1, fountain2, vase1],
    features: ["Multi-tier cascade", "Classic profile", "Outdoor-ready"],
    leadTime: "6–10 weeks",
    madeToOrder: true,
    sku: "DI-FNT-WHT-07",
    rating: 4.6,
    reviewsCount: 9,
    tags: ["fountain", "outdoor", "garden"],
  },
  {
    id: 8,
    slug: "marble-dining-table",
    name: "Marble Dining Table",
    category: "furniture",
    priceLabel: "Price on Request",
    shortDescription: "Luxury dining with premium marble top.",
    description:
      "An elegant dining centerpiece crafted with durable marble and refined proportions, perfect for contemporary homes and boutique spaces.",
    specs: {
      width: "72–96 in (custom)",
      material: "Italian/Carrara/Custom",
      finish: "Sealed, easy-care surface",
      origin: "India",
    },
    variants: { sizes: ["6 seater", "8 seater", "10 seater"], finishes: ["Honed", "Polished"] },
    images: [dining1, dining2, washbasin1],
    features: ["Refined edge profile", "Premium slab", "Custom base"],
    leadTime: "5–8 weeks",
    madeToOrder: true,
    sku: "DI-FUR-DIN-08",
    rating: 4.7,
    reviewsCount: 12,
    tags: ["furniture", "dining", "luxury"],
  },
  // Additional products to power more PDPs and gallery links
  {
    id: 9,
    slug: "decorative-ganesha-idol",
    name: "Decorative Ganesha Idol",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Elegant Ganesha for interior decor and pooja rooms.",
    description:
      "A refined decorative Ganesha idol featuring smooth contours and delicate detailing. Perfect for modern interiors seeking spiritual elegance.",
    specs: { height: "18–36 in (custom)", material: "Makrana Marble", finish: "Satin polish", origin: "India" },
    variants: { sizes: ["18 in", "24 in", "30 in", "36 in"], finishes: ["Natural", "Gold Accents"] },
    images: [ganesha2, ganeshDecor, whiteGanesha],
    features: ["Minimal classic form", "Fine hand-polish", "Home-friendly scale"],
    leadTime: "3–5 weeks",
    madeToOrder: true,
    sku: "DI-GAN-DEC-09",
    rating: 4.8,
    reviewsCount: 18,
    tags: ["ganesha", "decor", "pooja"],
  },
  {
    id: 10,
    slug: "black-marble-ganesha",
    name: "Black Marble Ganesha",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Striking black marble Ganesha with bold presence.",
    description:
      "Carved from dark marble for dramatic contrast and presence. A statement spiritual piece for premium interiors.",
    specs: { height: "24–48 in (custom)", material: "Black Marble", finish: "Gloss", origin: "India" },
    variants: { sizes: ["24 in", "36 in", "48 in"], finishes: ["Gloss", "Matte"] },
    images: [ganesha3, ganesha1, ganesha2],
    features: ["Bold contrast", "Intricate adornments", "Temple-grade detail"],
    leadTime: "4–7 weeks",
    madeToOrder: true,
    sku: "DI-GAN-BLK-10",
    rating: 4.7,
    reviewsCount: 15,
    tags: ["ganesha", "black", "premium"],
  },
  {
    id: 11,
    slug: "buddha-elephant-sculpture",
    name: "Buddha-Elephant Sculpture",
    category: "religious",
    priceLabel: "Price on Request",
    shortDescription: "Unique ensemble featuring Buddha with elephant motif.",
    description:
      "A distinctive composition symbolizing wisdom and strength, crafted with layered relief work and balanced proportions.",
    specs: { height: "18–36 in (custom)", material: "Fine Marble", finish: "Polished", origin: "India" },
    images: [buddha2, buddha1, ganesha1],
    features: ["Symbolic ensemble", "Layered relief", "Polished edges"],
    leadTime: "3–5 weeks",
    madeToOrder: true,
    sku: "DI-BDH-ELP-11",
    rating: 4.6,
    reviewsCount: 9,
    tags: ["buddha", "elephant", "ensemble"],
  },
  {
    id: 12,
    slug: "divine-dancer-sculpture",
    name: "Divine Dancer – Sculpture",
    category: "custom",
    priceLabel: "Price on Request",
    shortDescription: "Contemporary divine dancer with fluid motion.",
    description:
      "A modern interpretation of a divine dancer—crafted to capture motion, grace, and expression in marble.",
    specs: { height: "24–60 in (custom)", material: "Italian/Makrana", finish: "Honed/Polished", origin: "India" },
    variants: { sizes: ["24 in", "36 in", "48 in"], finishes: ["Honed", "Polished"] },
    images: [dancing2, dancing1, buddha1],
    features: ["Dynamic silhouette", "Elegant gestures", "Custom pose options"],
    leadTime: "5–8 weeks",
    madeToOrder: true,
    sku: "DI-CST-DIV-12",
    rating: 4.9,
    reviewsCount: 7,
    tags: ["dance", "custom", "goddess"],
  },
  {
    id: 13,
    slug: "grey-stone-fountain",
    name: "Grey Fountain – Stone",
    category: "fountains",
    priceLabel: "Price on Request",
    shortDescription: "Modern elegance with grey marble tones.",
    description:
      "A sleek fountain with a contemporary profile and soothing cascade, ideal for courtyards and atriums.",
    specs: { height: "48–84 in (custom)", material: "Grey Marble", finish: "Weather-sealed", origin: "India" },
    images: [fountain2, fountain1, luxuryFountain],
    features: ["Soft cascade", "Modern silhouette", "Outdoor-ready"],
    leadTime: "6–10 weeks",
    madeToOrder: true,
    sku: "DI-FNT-GRY-13",
    rating: 4.5,
    reviewsCount: 6,
    tags: ["fountain", "grey", "outdoor"],
  },
  {
    id: 14,
    slug: "luxury-waterfall-fountain",
    name: "Luxury Waterfall Fountain",
    category: "fountains",
    priceLabel: "Price on Request",
    shortDescription: "Grand waterfall aesthetic for luxury outdoors.",
    description:
      "A dramatic waterfall-style fountain, engineered for smooth water sheets and premium garden presence.",
    specs: { height: "60–108 in (custom)", material: "White/Grey Marble", finish: "Outdoor polish", origin: "India" },
    images: [luxuryFountain, waterfallWhite1, fountain1],
    features: ["Waterfall sheet", "Monumental scale", "Premium sealing"],
    leadTime: "8–12 weeks",
    madeToOrder: true,
    sku: "DI-FNT-LUX-14",
    rating: 4.7,
    reviewsCount: 5,
    tags: ["fountain", "waterfall", "luxury"],
  },
  {
    id: 15,
    slug: "marble-vase-classic",
    name: "Marble Vase – Classic",
    category: "decor",
    priceLabel: "Price on Request",
    shortDescription: "Timeless marble vase for floral displays.",
    description:
      "Hand-turned marble vase with refined curves and balanced proportions. Suitable for consoles and center tables.",
    specs: { height: "8–18 in (custom)", material: "White Marble", finish: "Sealed polish", origin: "India" },
    images: [vase1, vase3],
    features: ["Hand-turned form", "Elegant profile", "Multiple sizes"],
    leadTime: "2–3 weeks",
    madeToOrder: true,
    sku: "DI-DEC-VAS-15",
    rating: 4.8,
    reviewsCount: 13,
    tags: ["vase", "decor", "classic"],
  },
  {
    id: 16,
    slug: "acrylic-wall-art",
    name: "Acrylic Wall Art",
    category: "decor",
    priceLabel: "Price on Request",
    shortDescription: "Geometric acrylic wall piece with depth.",
    description:
      "Layered acrylic panel with geometric patterning—adds luminous depth and modern elegance to walls.",
    specs: { width: "24–60 in (custom)", material: "Acrylic + Backboard", finish: "Gloss", origin: "India" },
    images: [wallArt1, wallArt2],
    features: ["Geometric depth", "Luminous finish", "Custom sizes"],
    leadTime: "2–4 weeks",
    madeToOrder: true,
    sku: "DI-DEC-ARL-16",
    rating: 4.6,
    reviewsCount: 8,
    tags: ["wall art", "acrylic", "decor"],
  },
  {
    id: 17,
    slug: "black-marble-washbasin",
    name: "Black Marble Washbasin",
    category: "decor",
    priceLabel: "Price on Request",
    shortDescription: "Contemporary basin carved from black marble.",
    description:
      "A sculptural washbasin with refined edges and sealed surface for easy maintenance.",
    specs: { width: "16–24 in (custom)", material: "Black Marble", finish: "Sealed polish", origin: "India" },
    images: [washbasin1, washbasinGrey],
    features: ["Water-resistant seal", "Sleek edges", "Custom sizes"],
    leadTime: "3–5 weeks",
    madeToOrder: true,
    sku: "DI-DEC-WSB-17",
    rating: 4.7,
    reviewsCount: 10,
    tags: ["washbasin", "bath", "black"],
  },
  {
    id: 18,
    slug: "acrylic-pendant-light",
    name: "Pendant Light – Acrylic",
    category: "lighting",
    priceLabel: "Price on Request",
    shortDescription: "Ambient pendant with acrylic diffuser.",
    description:
      "A refined pendant with warm diffusion and minimal hardware—ideal for accent lighting above consoles or dinettes.",
    specs: { width: "8–16 in (custom)", material: "Acrylic + Metal", finish: "Brushed/Gloss", origin: "India" },
    images: [pendant, wallArt1],
    features: ["Soft diffusion", "Minimal hardware", "Custom sizes"],
    leadTime: "2–3 weeks",
    madeToOrder: true,
    sku: "DI-DEC-PND-18",
    rating: 4.5,
    reviewsCount: 6,
    tags: ["lighting", "pendant", "acrylic"],
  },
  {
    id: 23,
    slug: "marble-pedestal-classic",
    name: "Marble Pedestal – Classic",
    category: "architectural",
    priceLabel: "Price on Request",
    shortDescription: "Classic marble pedestal for statues and decor.",
    description:
      "A timeless pedestal with clean lines and balanced proportions. Ideal base for statues, planters, and focal decor.",
    specs: { height: "24–42 in (custom)", material: "White Marble", finish: "Honed/Polished", origin: "India" },
    images: [pedestalBlue, pedestalRings],
    features: ["Stable footprint", "Refined edges", "Custom heights"],
    leadTime: "3–5 weeks",
    madeToOrder: true,
    sku: "DI-ARC-PED-23",
    rating: 4.7,
    reviewsCount: 10,
    tags: ["pedestal", "architectural", "base"],
  },
  {
    id: 24,
    slug: "marble-column-base-ringed",
    name: "Column Pedestal – Ringed",
    category: "architectural",
    priceLabel: "Price on Request",
    shortDescription: "Ring-detailed pedestal suitable as column base.",
    description:
      "A ring-detailed pedestal that works as a column base or as a standalone plinth for sculptures and decor.",
    specs: { height: "18–36 in (custom)", material: "White Marble", finish: "Polished", origin: "India" },
    images: [pedestalRings, pedestalBlue],
    features: ["Ring detail", "Load-bearing design", "Custom diameters"],
    leadTime: "4–6 weeks",
    madeToOrder: true,
    sku: "DI-ARC-CLB-24",
    rating: 4.6,
    reviewsCount: 7,
    tags: ["column", "base", "architectural"],
  },
  {
    id: 25,
    slug: "marble-temple-facade",
    name: "Marble Temple Facade",
    category: "architectural",
    priceLabel: "Price on Request",
    shortDescription: "Hand-carved temple facade for home mandirs.",
    description:
      "An ornate temple facade with intricate carvings and traditional profiles—customized for home mandirs and sanctums.",
    specs: { width: "36–84 in (custom)", material: "Makrana/Italian Marble", finish: "Hand-polished", origin: "India" },
    images: [templeBrown, whiteGanesha],
    features: ["Ornate carvings", "Traditional profiles", "Custom sizes"],
    leadTime: "8–12 weeks",
    madeToOrder: true,
    sku: "DI-ARC-TMP-25",
    rating: 4.8,
    reviewsCount: 5,
    tags: ["temple", "mandir", "facade"],
  },
  {
    id: 26,
    slug: "interior-hall-columns",
    name: "Interior Hall Columns",
    category: "architectural",
    priceLabel: "Price on Request",
    shortDescription: "Set of interior hall columns in marble.",
    description:
      "A coordinated set of interior columns for galleries and halls, engineered for structural and aesthetic harmony.",
    specs: { height: "96–144 in (custom)", material: "White/Grey Marble", finish: "Polished", origin: "India" },
    images: [interiorHall, pedestalRings],
    features: ["Structural grade", "Matched set", "Custom capitals"],
    leadTime: "12–16 weeks",
    madeToOrder: true,
    sku: "DI-ARC-COL-26",
    rating: 4.7,
    reviewsCount: 3,
    tags: ["column", "hall", "architectural"],
  },
  {
    id: 19,
    slug: "white-marble-table",
    name: "White Marble Table",
    category: "furniture",
    priceLabel: "Price on Request",
    shortDescription: "Bright marble table with slim profile.",
    description:
      "A versatile marble table with slender edge and balanced stance, ideal for living rooms and lounges.",
    specs: { width: "48–72 in (custom)", material: "White Marble", finish: "Sealed", origin: "India" },
    images: [whiteMarbleTable, tableMarbleWhite],
    features: ["Slim edge profile", "Refined polish", "Versatile sizing"],
    leadTime: "4–6 weeks",
    madeToOrder: true,
    sku: "DI-FUR-TBL-19",
    rating: 4.6,
    reviewsCount: 9,
    tags: ["table", "marble", "white"],
  },
  {
    id: 20,
    slug: "feng-shui-wall-decor",
    name: "Feng Shui Wall Decor",
    category: "decor",
    priceLabel: "Price on Request",
    shortDescription: "Harmonizing wall piece with symbolic geometry.",
    description:
      "A balanced wall composition inspired by feng shui principles—adds calm, order, and focus to interiors.",
    specs: { width: "24–60 in (custom)", material: "Acrylic/Composite", finish: "Matte/Gloss", origin: "India" },
    images: [fengShui, wallArt2],
    features: ["Symbolic geometry", "Clean edges", "Custom sizes"],
    leadTime: "2–4 weeks",
    madeToOrder: true,
    sku: "DI-DEC-FSH-20",
    rating: 4.6,
    reviewsCount: 7,
    tags: ["feng shui", "wall art", "decor"],
  },
  {
    id: 21,
    slug: "elegant-dining-table",
    name: "Elegant Dining Table",
    category: "furniture",
    priceLabel: "Price on Request",
    shortDescription: "Refined dining table with premium marble top.",
    description:
      "A sophisticated dining table featuring a premium marble top and customizable base options to suit your interior style.",
    specs: { width: "72–96 in (custom)", material: "Italian/Carrara", finish: "Sealed", origin: "India" },
    images: [dining2, dining1],
    features: ["Premium slab", "Custom base", "Dining-ready seal"],
    leadTime: "5–8 weeks",
    madeToOrder: true,
    sku: "DI-FUR-EDT-21",
    rating: 4.7,
    reviewsCount: 8,
    tags: ["dining", "elegant", "furniture"],
  },
  {
    id: 22,
    slug: "marble-dining-set",
    name: "Marble Dining Set",
    category: "furniture",
    priceLabel: "Price on Request",
    shortDescription: "Coordinated marble dining table with chairs.",
    description:
      "A complete dining solution with a marble-top table and matching chairs. Designed for comfort and luxury.",
    specs: { width: "72–96 in (custom)", material: "Italian/Carrara", finish: "Sealed", origin: "India" },
    images: [dining1, dining2],
    features: ["Coordinated set", "Comfort seating", "Premium finish"],
    leadTime: "6–9 weeks",
    madeToOrder: true,
    sku: "DI-FUR-MDS-22",
    rating: 4.6,
    reviewsCount: 6,
    tags: ["dining", "set", "furniture"],
  },
  {
    id: 27,
    slug: "backlit-acrylic-wall-art",
    name: "Backlit Acrylic Wall Art",
    category: "lighting",
    priceLabel: "Price on Request",
    shortDescription: "Luminous acrylic wall art with integrated backlight.",
    description:
      "A statement wall piece featuring layered acrylic and integrated backlighting for a soft ambient glow.",
    specs: { width: "24–60 in (custom)", material: "Acrylic + LED", finish: "Gloss", origin: "India" },
    images: [wallArt2, wallArt1],
    features: ["Integrated LED", "Uniform diffusion", "Custom sizes"],
    leadTime: "3–5 weeks",
    madeToOrder: true,
    sku: "DI-LIT-BWA-27",
    rating: 4.7,
    reviewsCount: 6,
    tags: ["lighting", "backlit", "acrylic"],
  },
  {
    id: 28,
    slug: "acrylic-glass-frame-luminous",
    name: "Acrylic Glass Frame – Luminous",
    category: "lighting",
    priceLabel: "Price on Request",
    shortDescription: "Edge-lit acrylic glass frame for modern interiors.",
    description:
      "A sleek acrylic glass frame with edge lighting—adds a refined luminous accent to walls and corridors.",
    specs: { width: "18–48 in (custom)", material: "Acrylic + LED", finish: "Gloss", origin: "India" },
    images: [wallArtAcrylic, wallArt2],
    features: ["Edge lighting", "Slim profile", "Custom sizes"],
    leadTime: "2–4 weeks",
    madeToOrder: true,
    sku: "DI-LIT-AGF-28",
    rating: 4.6,
    reviewsCount: 5,
    tags: ["lighting", "acrylic", "frame"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, limit);
}
