export interface Product {
  id: number;
  name: string;
  price: number;
  origPrice?: number;
  category: string;
  colors: string[];
  sizes: string[];
  rating: number;
  reviews: number;
  img: string;
  imgs: string[];
  tag: string;
  desc: string;
  specs: string[];
  isNew: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Linen Wrap Dress",
    price: 89,
    category: "women",
    colors: ["ivory", "rust", "camel"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.8,
    reviews: 42,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "new",
    desc: "A timeless wrap silhouette crafted in breathable linen. Adjustable tie waist, flutter sleeves, and a midi length that transitions effortlessly from beach to dinner.",
    specs: [
      "Material: 100% French Linen",
      "Fit: Relaxed",
      "Length: Midi (below knee)",
      "Model wears size S",
      "Made in Portugal",
    ],
    isNew: true,
  },
  {
    id: 2,
    name: "Relaxed Linen Jacket",
    price: 145,
    category: "men",
    colors: ["sage", "navy", "black"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.5,
    reviews: 28,
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "",
    desc: "A modern take on the classic blazer — unstructured for maximum comfort, tailored enough for any occasion. Pairs with chinos or denim.",
    specs: [
      "Material: 55% Linen, 45% Cotton",
      "Fit: Relaxed / Unstructured",
      "Two side pockets, one breast pocket",
      "Model wears size M",
      "Made in Italy",
    ],
    isNew: false,
  },
  {
    id: 3,
    name: "Structured Leather Tote",
    price: 119,
    origPrice: 149,
    category: "accessories",
    colors: ["camel", "black"],
    sizes: [],
    rating: 4.9,
    reviews: 67,
    img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "sale",
    desc: "Handcrafted from full-grain Italian leather. A spacious interior with magnetic closure and an interior zip pocket.",
    specs: [
      "Full-grain Italian leather",
      "Dimensions: 38 × 28 × 14 cm",
      "Interior zip pocket + 2 slip pockets",
      "Magnetic snap closure",
      "Adjustable shoulder strap included",
    ],
    isNew: false,
  },
  {
    id: 4,
    name: "Oversized Blazer",
    price: 175,
    category: "women",
    colors: ["ivory", "black", "blush"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.9,
    reviews: 89,
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "trending",
    desc: "A statement piece that elevates any look. Oversized lapels, padded shoulders, and a cinched-waist option for versatility.",
    specs: [
      "Material: 70% Wool, 30% Polyester",
      "Oversized fit — size down for tailored look",
      "Two welt pockets",
      "Single button closure",
      "Dry clean recommended",
    ],
    isNew: false,
  },
  {
    id: 5,
    name: "Chunky Sneakers",
    price: 112,
    origPrice: 160,
    category: "footwear",
    colors: ["ivory", "black"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.6,
    reviews: 54,
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "sale",
    desc: "Retro-inspired chunky sole sneakers with premium leather upper. Vulcanized rubber sole for durability.",
    specs: [
      "Upper: Genuine leather",
      "Sole: Vulcanized rubber chunky platform",
      "Cushioned insole",
      "Lace-up closure",
      "Runs true to size",
    ],
    isNew: false,
  },
  {
    id: 6,
    name: "Silk Midi Skirt",
    price: 98,
    category: "women",
    colors: ["blush", "ivory", "rust"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.7,
    reviews: 36,
    img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "new",
    desc: "Fluid silk-satin midi skirt with a bias cut that moves beautifully. Elasticated waistband for comfort.",
    specs: [
      "Material: 100% Silk Satin",
      "Bias cut for fluid drape",
      "Elasticated waist",
      "Length: Midi",
      "Hand wash cold",
    ],
    isNew: true,
  },
  {
    id: 7,
    name: "Classic Trench Coat",
    price: 229,
    category: "women",
    colors: ["camel", "ivory", "black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviews: 91,
    img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "trending",
    desc: "The definitive outerwear piece. Water-resistant cotton gabardine, storm flap, and adjustable belt.",
    specs: [
      "Material: 100% Cotton Gabardine",
      "Water-resistant finish",
      "Double-breasted button closure",
      "Detachable belt",
      "Unisex fit, see size guide",
    ],
    isNew: false,
  },
  {
    id: 8,
    name: "Leather Crossbody",
    price: 135,
    category: "accessories",
    colors: ["black", "camel", "rust"],
    sizes: [],
    rating: 4.7,
    reviews: 43,
    img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "",
    desc: "Compact yet roomy crossbody in pebbled leather. Gold-tone hardware, back slip pocket.",
    specs: [
      "Pebbled genuine leather",
      "Gold-tone hardware",
      "Interior: 1 zip + 2 slip pockets",
      "Adjustable strap (50–120 cm)",
      "Dimensions: 22 × 16 × 6 cm",
    ],
    isNew: false,
  },
  {
    id: 9,
    name: "Cropped Knit Top",
    price: 58,
    category: "women",
    colors: ["sage", "ivory", "blush"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.5,
    reviews: 29,
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4ac3?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4ac3?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "new",
    desc: "Soft ribbed knit crop top with a square neckline. Perfect layering piece or standalone statement.",
    specs: [
      "Material: 60% Cotton, 40% Modal",
      "Ribbed texture",
      "Cropped fit — hits at natural waist",
      "Square neckline",
      "Machine wash cold",
    ],
    isNew: true,
  },
  {
    id: 10,
    name: "Cargo Wide Trousers",
    price: 115,
    category: "men",
    colors: ["sage", "black", "camel"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.4,
    reviews: 18,
    img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "new",
    desc: "Modern cargo trousers with a relaxed wide-leg cut. Multiple pockets, drawstring waist.",
    specs: [
      "Material: 100% Cotton twill",
      "Wide-leg, relaxed fit",
      "6-pocket utility design",
      "Drawstring + button waist",
      "Machine wash",
    ],
    isNew: true,
  },
  {
    id: 11,
    name: "Platform Loafers",
    price: 168,
    category: "footwear",
    colors: ["black", "ivory", "camel"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviews: 55,
    img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "trending",
    desc: "A modern take on the classic loafer with a bold platform sole. Leather upper, memory foam insole.",
    specs: [
      "Upper: Genuine leather",
      "Platform height: 4 cm",
      "Memory foam insole",
      "Slip-on style with side gusset",
      "Sizes run true",
    ],
    isNew: false,
  },
  {
    id: 12,
    name: "Statement Sunglasses",
    price: 79,
    category: "accessories",
    colors: ["black", "camel"],
    sizes: [],
    rating: 4.6,
    reviews: 33,
    img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
    ],
    tag: "",
    desc: "Oversized square frames with UV400 polarized lenses. Lightweight acetate — all-day comfort.",
    specs: [
      "Frame: Lightweight acetate",
      "Lens: UV400 polarized",
      "Frame width: 140 mm",
      "Includes hard case & cloth",
      "100% UV protection",
    ],
    isNew: false,
  },
];

export const COLOR_MAP: Record<string, string> = {
  ivory: "#f0ede6",
  rust: "#8b3a3a",
  camel: "#d4a853",
  black: "#1a1a1a",
  sage: "#8a9e8a",
  navy: "#4a6fa5",
  blush: "#c9a89a",
};

export function getStarsDisplay(rating: number): string {
  return "★".repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? "★" : "");
}

export function getStarsWithEmpty(rating: number): string {
  return (
    "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating))
  );
}
