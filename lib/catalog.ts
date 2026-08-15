export type CategorySlug = "mobiles" | "electronics" | "toys";

export type Product = {
  id: number;
  slug: string;
  name: string;
  arabicName: string;
  category: CategorySlug;
  subcategory: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  secondaryImage: string;
  badge?: string;
  delivery: string;
  stock: "in-stock" | "low-stock";
  age?: string;
  colors: string[];
  options?: string[];
  highlights: string[];
  specs: Record<string, string>;
  featured?: boolean;
  newArrival?: boolean;
};

export const categoryDetails: Record<
  CategorySlug,
  {
    name: string;
    arabicName: string;
    eyebrow: string;
    description: string;
    color: string;
  }
> = {
  mobiles: {
    name: "Mobiles",
    arabicName: "الجوالات",
    eyebrow: "Always connected",
    description:
      "Flagship phones, everyday essentials, wearables and accessories—with clear warranty and delivery details.",
    color: "blue",
  },
  electronics: {
    name: "Electronics",
    arabicName: "الإلكترونيات",
    eyebrow: "Tech that fits your day",
    description:
      "Audio, gaming, computing and smart-home favorites selected for work, play and everything between.",
    color: "navy",
  },
  toys: {
    name: "Kids' Toys",
    arabicName: "ألعاب الأطفال",
    eyebrow: "Big fun, little moments",
    description:
      "Creative, educational and active-play picks, organized by age so finding the right gift feels easy.",
    color: "coral",
  },
};

const images = {
  phone: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85",
  phoneDark:
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1200&q=85",
  earbuds:
    "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1200&q=85",
  headphones:
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
  laptop:
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85",
  watch:
    "https://images.unsplash.com/photo-1554644732-335e0df8615e?auto=format&fit=crop&w=1200&q=85",
  game:
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1200&q=85",
  console:
    "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=85",
  camera:
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=85",
  speaker:
    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=85",
  blocks:
    "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1200&q=85",
  bear: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=1200&q=85",
  robot:
    "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1200&q=85",
  drone:
    "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=85",
  toys: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=1200&q=85",
  car: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=1200&q=85",
};

export const products: Product[] = [
  {
    id: 1,
    slug: "iphone-16-pro-max-256gb",
    name: "iPhone 16 Pro Max 256GB",
    arabicName: "آيفون 16 برو ماكس 256 جيجابايت",
    category: "mobiles",
    subcategory: "Smartphones",
    brand: "Apple",
    price: 5099,
    oldPrice: 5399,
    rating: 4.9,
    reviews: 318,
    image: images.phone,
    secondaryImage: images.phoneDark,
    badge: "Bestseller",
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    colors: ["#c8b7a6", "#202124", "#f1f0ea"],
    options: ["256GB", "512GB", "1TB"],
    highlights: [
      "6.9-inch Super Retina XDR display",
      "A18 Pro chip with all-day battery",
      "48MP Fusion camera system",
    ],
    specs: {
      Display: "6.9-inch OLED",
      Storage: "256GB",
      Camera: "48MP Fusion system",
      Warranty: "2-year Ateeq care",
    },
    featured: true,
  },
  {
    id: 2,
    slug: "samsung-galaxy-s25-ultra",
    name: "Samsung Galaxy S25 Ultra",
    arabicName: "سامسونج جالكسي S25 ألترا",
    category: "mobiles",
    subcategory: "Smartphones",
    brand: "Samsung",
    price: 4499,
    oldPrice: 4799,
    rating: 4.8,
    reviews: 244,
    image: images.phoneDark,
    secondaryImage: images.phone,
    badge: "Save SAR 300",
    delivery: "Free next-day delivery",
    stock: "in-stock",
    colors: ["#5e6577", "#d9d0bd", "#202124"],
    options: ["256GB", "512GB"],
    highlights: [
      "Galaxy AI productivity tools",
      "200MP pro-grade camera",
      "Built-in S Pen and titanium frame",
    ],
    specs: {
      Display: "6.9-inch Dynamic AMOLED",
      Storage: "256GB",
      Camera: "200MP wide camera",
      Warranty: "2 years",
    },
    featured: true,
  },
  {
    id: 3,
    slug: "nothing-phone-3a-5g",
    name: "Nothing Phone (3a) 5G",
    arabicName: "ناثينج فون 3a 5G",
    category: "mobiles",
    subcategory: "Smartphones",
    brand: "Nothing",
    price: 1499,
    rating: 4.6,
    reviews: 87,
    image: images.phone,
    secondaryImage: images.phoneDark,
    badge: "New",
    delivery: "Free next-day delivery",
    stock: "low-stock",
    colors: ["#f5f5f1", "#202124", "#335fbe"],
    options: ["128GB", "256GB"],
    highlights: [
      "Distinctive Glyph interface",
      "50MP optical zoom camera",
      "Bright 120Hz AMOLED display",
    ],
    specs: {
      Display: "6.77-inch AMOLED",
      Storage: "128GB",
      Camera: "50MP dual camera",
      Warranty: "2 years",
    },
    newArrival: true,
  },
  {
    id: 4,
    slug: "airpods-pro-2-usb-c",
    name: "AirPods Pro 2 with USB-C",
    arabicName: "إيربودز برو 2 بمنفذ USB-C",
    category: "mobiles",
    subcategory: "Accessories",
    brand: "Apple",
    price: 899,
    oldPrice: 999,
    rating: 4.8,
    reviews: 452,
    image: images.earbuds,
    secondaryImage: images.headphones,
    badge: "Popular",
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    colors: ["#ffffff"],
    highlights: [
      "Active Noise Cancellation",
      "Adaptive Audio and Transparency",
      "USB-C MagSafe charging case",
    ],
    specs: {
      Battery: "Up to 30 hours with case",
      Charging: "USB-C and MagSafe",
      Resistance: "IP54",
      Warranty: "2 years",
    },
    featured: true,
  },
  {
    id: 5,
    slug: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5 Headphones",
    arabicName: "سماعات سوني WH-1000XM5",
    category: "electronics",
    subcategory: "Audio",
    brand: "Sony",
    price: 1299,
    oldPrice: 1499,
    rating: 4.8,
    reviews: 198,
    image: images.headphones,
    secondaryImage: images.earbuds,
    badge: "Save SAR 200",
    delivery: "Free next-day delivery",
    stock: "in-stock",
    colors: ["#202124", "#e6dfd5", "#34465b"],
    highlights: [
      "Industry-leading noise cancellation",
      "Up to 30-hour battery",
      "Crystal-clear hands-free calls",
    ],
    specs: {
      Battery: "Up to 30 hours",
      Connectivity: "Bluetooth 5.2",
      Weight: "250g",
      Warranty: "2 years",
    },
    featured: true,
  },
  {
    id: 6,
    slug: "macbook-air-13-m4",
    name: "MacBook Air 13-inch M4",
    arabicName: "ماك بوك إير 13 إنش M4",
    category: "electronics",
    subcategory: "Computing",
    brand: "Apple",
    price: 4299,
    rating: 4.9,
    reviews: 124,
    image: images.laptop,
    secondaryImage: images.watch,
    badge: "New",
    delivery: "Free next-day delivery",
    stock: "in-stock",
    colors: ["#c8ccd1", "#282b31", "#a9b9cc"],
    options: ["256GB", "512GB"],
    highlights: [
      "M4 chip for fast everyday work",
      "Up to 18 hours of battery",
      "Ultra-light fanless design",
    ],
    specs: {
      Display: "13.6-inch Liquid Retina",
      Memory: "16GB unified memory",
      Storage: "256GB SSD",
      Warranty: "2 years",
    },
    newArrival: true,
  },
  {
    id: 7,
    slug: "apple-watch-series-10",
    name: "Apple Watch Series 10",
    arabicName: "ساعة آبل سيريس 10",
    category: "electronics",
    subcategory: "Wearables",
    brand: "Apple",
    price: 1599,
    rating: 4.7,
    reviews: 96,
    image: images.watch,
    secondaryImage: images.phone,
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    colors: ["#1f2124", "#d7d8d6", "#d6b3a6"],
    options: ["42mm", "46mm"],
    highlights: [
      "Larger, brighter wide-angle display",
      "Advanced health and activity insights",
      "Fast charging for all-day use",
    ],
    specs: {
      Case: "Aluminium, 42mm",
      Display: "Always-On Retina",
      Resistance: "50m water resistant",
      Warranty: "2 years",
    },
  },
  {
    id: 8,
    slug: "playstation-5-slim-disc",
    name: "PlayStation 5 Slim Disc Edition",
    arabicName: "بلايستيشن 5 سليم إصدار الأقراص",
    category: "electronics",
    subcategory: "Gaming",
    brand: "PlayStation",
    price: 1999,
    oldPrice: 2199,
    rating: 4.9,
    reviews: 335,
    image: images.console,
    secondaryImage: images.game,
    badge: "Weekend deal",
    delivery: "Free next-day delivery",
    stock: "low-stock",
    colors: ["#f5f5f5"],
    highlights: [
      "Ultra-high speed SSD",
      "Immersive haptic feedback",
      "4K gaming and ray tracing",
    ],
    specs: {
      Storage: "1TB SSD",
      Resolution: "Up to 4K 120Hz",
      Included: "DualSense controller",
      Warranty: "2 years",
    },
    featured: true,
  },
  {
    id: 9,
    slug: "jbl-flip-6-speaker",
    name: "JBL Flip 6 Portable Speaker",
    arabicName: "مكبر صوت JBL Flip 6 المحمول",
    category: "electronics",
    subcategory: "Audio",
    brand: "JBL",
    price: 449,
    oldPrice: 529,
    rating: 4.7,
    reviews: 276,
    image: images.speaker,
    secondaryImage: images.headphones,
    badge: "Under SAR 500",
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    colors: ["#202124", "#1f5faa", "#cf443c"],
    highlights: [
      "Bold JBL Original Pro Sound",
      "IP67 waterproof and dustproof",
      "Up to 12 hours of play time",
    ],
    specs: {
      Battery: "Up to 12 hours",
      Resistance: "IP67",
      Connectivity: "Bluetooth 5.1",
      Warranty: "2 years",
    },
  },
  {
    id: 10,
    slug: "fujifilm-instax-mini-12",
    name: "Fujifilm Instax Mini 12",
    arabicName: "كاميرا فوجي فيلم إنستاكس ميني 12",
    category: "electronics",
    subcategory: "Cameras",
    brand: "Fujifilm",
    price: 399,
    rating: 4.6,
    reviews: 148,
    image: images.camera,
    secondaryImage: images.toys,
    badge: "Gift favorite",
    delivery: "Free next-day delivery",
    stock: "in-stock",
    colors: ["#a5cee5", "#f2ccd4", "#f2f0e8"],
    highlights: [
      "Automatic exposure and flash",
      "Close-up mode with parallax correction",
      "Prints in about five seconds",
    ],
    specs: {
      Film: "Instax Mini",
      Exposure: "Automatic",
      Power: "2 × AA batteries",
      Warranty: "1 year",
    },
    newArrival: true,
  },
  {
    id: 11,
    slug: "lego-classic-creative-box",
    name: "LEGO Classic Creative Box",
    arabicName: "صندوق ليغو كلاسيك الإبداعي",
    category: "toys",
    subcategory: "Building Sets",
    brand: "LEGO",
    price: 249,
    oldPrice: 299,
    rating: 4.9,
    reviews: 214,
    image: images.blocks,
    secondaryImage: images.toys,
    badge: "Parent pick",
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    age: "4+ years",
    colors: ["#f6c945", "#e04b3f", "#235ab8"],
    highlights: [
      "790 colorful pieces",
      "Idea booklet for open-ended building",
      "Compatible with all LEGO Classic sets",
    ],
    specs: {
      Pieces: "790",
      Age: "4+ years",
      Material: "ABS plastic",
      Safety: "CE tested",
    },
    featured: true,
  },
  {
    id: 12,
    slug: "smart-learning-robot",
    name: "Smart Learning Robot",
    arabicName: "روبوت التعلم الذكي",
    category: "toys",
    subcategory: "STEM Toys",
    brand: "Makeblock",
    price: 329,
    rating: 4.7,
    reviews: 72,
    image: images.robot,
    secondaryImage: images.blocks,
    badge: "STEM pick",
    delivery: "Free next-day delivery",
    stock: "in-stock",
    age: "8+ years",
    colors: ["#ec9328", "#3f7bbd"],
    highlights: [
      "Screen-free coding activities",
      "Build, program and play challenges",
      "Rechargeable with kid-safe parts",
    ],
    specs: {
      Age: "8+ years",
      Battery: "Rechargeable",
      Activities: "20 guided projects",
      Safety: "CE tested",
    },
    newArrival: true,
  },
  {
    id: 13,
    slug: "soft-adventure-teddy",
    name: "Soft Adventure Teddy",
    arabicName: "دبدوب المغامرات الناعم",
    category: "toys",
    subcategory: "Plush Toys",
    brand: "Ateeq Play",
    price: 89,
    rating: 4.8,
    reviews: 164,
    image: images.bear,
    secondaryImage: images.toys,
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    age: "12+ months",
    colors: ["#b58a63", "#e8d3be"],
    highlights: [
      "Super-soft washable plush",
      "Lightweight for little hands",
      "Gift-ready recyclable box",
    ],
    specs: {
      Height: "36cm",
      Age: "12+ months",
      Care: "Hand washable",
      Safety: "EN71 tested",
    },
  },
  {
    id: 14,
    slug: "mini-explorer-drone",
    name: "Mini Explorer Camera Drone",
    arabicName: "درون المستكشف الصغير بالكاميرا",
    category: "toys",
    subcategory: "Outdoor Play",
    brand: "SkyFun",
    price: 279,
    oldPrice: 349,
    rating: 4.5,
    reviews: 91,
    image: images.drone,
    secondaryImage: images.robot,
    badge: "Save SAR 70",
    delivery: "Free next-day delivery",
    stock: "low-stock",
    age: "10+ years",
    colors: ["#22252a", "#f2f2ef"],
    highlights: [
      "One-button takeoff and landing",
      "HD camera with live phone view",
      "Propeller guards included",
    ],
    specs: {
      Flight: "Up to 12 minutes",
      Range: "60m",
      Age: "10+ years",
      Safety: "Adult supervision advised",
    },
    featured: true,
  },
  {
    id: 15,
    slug: "hot-wheels-city-track-set",
    name: "Hot Wheels City Track Set",
    arabicName: "مجموعة حلبة هوت ويلز سيتي",
    category: "toys",
    subcategory: "Vehicles",
    brand: "Hot Wheels",
    price: 179,
    rating: 4.7,
    reviews: 133,
    image: images.car,
    secondaryImage: images.blocks,
    badge: "Fast fun",
    delivery: "Get it today in Riyadh",
    stock: "in-stock",
    age: "4+ years",
    colors: ["#e83c32", "#2b65be"],
    highlights: [
      "Loop, jump and crash-zone play",
      "One die-cast car included",
      "Connects to other City sets",
    ],
    specs: {
      Included: "Track and 1 car",
      Age: "4+ years",
      Assembly: "Adult assembly required",
      Safety: "Small parts warning",
    },
  },
  {
    id: 16,
    slug: "pretend-play-market-set",
    name: "Pretend Play Market Set",
    arabicName: "مجموعة متجر اللعب التخيلي",
    category: "toys",
    subcategory: "Role Play",
    brand: "Ateeq Play",
    price: 219,
    rating: 4.6,
    reviews: 66,
    image: images.toys,
    secondaryImage: images.bear,
    delivery: "Free next-day delivery",
    stock: "in-stock",
    age: "3+ years",
    colors: ["#e8a13d", "#4f91c9", "#df6b67"],
    highlights: [
      "32 pretend food and shop pieces",
      "Working scanner light and sounds",
      "Encourages social and number skills",
    ],
    specs: {
      Pieces: "32",
      Age: "3+ years",
      Batteries: "2 × AA (not included)",
      Safety: "CE tested",
    },
    newArrival: true,
  },
];

export const brands = [
  "Apple",
  "Samsung",
  "Sony",
  "LEGO",
  "JBL",
  "PlayStation",
  "Fujifilm",
  "Hot Wheels",
  "Makeblock",
  "Ateeq Play",
];

export const featuredProducts = products.filter((product) => product.featured);
export const dealProducts = products.filter((product) => product.oldPrice);
export const newProducts = products.filter((product) => product.newArrival);

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: CategorySlug) {
  return products.filter((product) => product.category === category);
}

export function formatPrice(value: number, locale = "en-SA") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "SAR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const policyPages = {
  delivery: {
    title: "Delivery & collection",
    intro:
      "Clear delivery windows, free collection options and careful handling for every order.",
    sections: [
      [
        "Same-day delivery",
        "Eligible Riyadh orders placed before 2 PM can arrive the same evening. The exact promise appears on each product and at checkout.",
      ],
      [
        "Standard delivery",
        "Orders outside the same-day zone usually arrive in 1–3 business days. Demo fees are shown before you place the order.",
      ],
      [
        "Store collection",
        "Choose collection at checkout and wait for the ready-to-collect message before visiting the store.",
      ],
    ],
  },
  returns: {
    title: "Returns & exchanges",
    intro:
      "A straightforward 14-day return window for unopened items, with dedicated support for faulty products.",
    sections: [
      [
        "Change of mind",
        "Return unopened products with their original packaging and proof of purchase within 14 days.",
      ],
      [
        "Faulty products",
        "Contact our care team for diagnosis. Eligible products will be repaired, replaced or refunded according to local consumer rules.",
      ],
      [
        "Toy safety",
        "For hygiene and safety, opened plush, personal-care and selected children’s products may not be returnable unless faulty.",
      ],
    ],
  },
  warranty: {
    title: "Warranty & care",
    intro:
      "Genuine products, clear warranty terms and a local team that stays with you after purchase.",
    sections: [
      [
        "What is covered",
        "Most electronics include a two-year manufacturer or Ateeq warranty. Coverage is stated on each product page.",
      ],
      [
        "Getting support",
        "Bring your invoice or order number to the store, or begin a support request through the Help page.",
      ],
      [
        "Accidental damage",
        "Accidental damage is not included in standard coverage. Optional device-care plans are planned for the production store.",
      ],
    ],
  },
  privacy: {
    title: "Privacy",
    intro:
      "This demo stores only cart, wishlist and language preferences in your browser. It does not transmit personal data.",
    sections: [
      [
        "Demo data",
        "Checkout and account forms are visual demonstrations. Submitted values are not sent to a database or payment provider.",
      ],
      [
        "Local preferences",
        "Cart and wishlist selections use local browser storage so the demo feels continuous when you move between pages.",
      ],
      [
        "Production readiness",
        "A production launch will require consent management, a full privacy notice and security review of every external service.",
      ],
    ],
  },
} as const;

export type PolicySlug = keyof typeof policyPages;
