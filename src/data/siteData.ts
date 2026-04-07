export type CategorySortKey = "relevance" | "priceLowToHigh" | "priceHighToLow";

export type Product = {
  id: string;
  title: string;
  hindiTitle?: string;
  categorySlugs: string[];
  image: {
    alt: string;
    // Keep it JSON-driven; if you later add real images, put a public path like "/products/p1.jpg"
    src?: string;
    gradient?: string; // fallback visual
  };
  price: number;
  offerPrice?: number;
  discount: {
    enabled: boolean;
    couponAllowed: boolean;
    couponCode?: string;
  };
  tags: string[];
  description: string;
};

export type PageConfig = {
  slug: string; // route, e.g. "shirts" => /shirts
  type: "category" | "info";
  title: string;
  hindiTitle?: string;
  banner: {
    eyebrow?: string;
    headline: string;
    subhead?: string;
    gradient?: string;
  };
  // For category pages
  category?: {
    defaultSort: CategorySortKey;
    showFilters: boolean;
  };
  // For info pages
  infoBlocks?: Array<{
    title: string;
    description?: string;
    items?: string[];
  }>;
};

export const siteData = {
  shop: {
    name: "Sanware Collection",
    hindiName: "सांवरे कलेक्शन |",
    tagline: "Premium trendy men collection",
    whatsappNumberE164: "916394641457", // +91 6394641457
    owner: {
      name: "Abhishek Tiwari (Monu)",
      phone: "6394641457",
    },
    address: {
      title: "सांवरे कलेक्शन | Sanware Collection",
      line1: "Rampur Bhagan",
      line2: "Near India 1 ATM",
      city: "Rampur",
      district: "Ayodhya",
      state: "UP",
      mapUrl: "https://maps.app.goo.gl/Ar5XgRpbPvya7Lhv6",
    },
    openings: {
      title: "Openings",
      items: [
        "Mon–Sun: 9:00 AM – 9:00 PM",
        "Call/WhatsApp before visiting for latest timings",
      ],
    },
  },

  categories: [
    { slug: "lower", title: "Lower", hindiTitle: "लोअर" },
    { slug: "shirts", title: "Shirts", hindiTitle: "शर्ट" },
    { slug: "pants", title: "Pants", hindiTitle: "पैंट" },
    { slug: "mixed-items", title: "Mixed Items", hindiTitle: "मिक्स आइटम्स" },
    { slug: "trending", title: "Trending", hindiTitle: "ट्रेंडिंग" },
    { slug: "new-arrivals", title: "New Arrivals", hindiTitle: "न्यू अराइवल्स" },
    { slug: "summer-special", title: "Summer Special", hindiTitle: "समर स्पेशल" },
    { slug: "offers", title: "Offers", hindiTitle: "ऑफर्स" },
  ],

  pages: [
    {
      slug: "lower",
      type: "category",
      title: "Lower",
      hindiTitle: "लोअर",
      banner: {
        eyebrow: "Comfort • Street • Gym",
        headline: "Premium Lowers for everyday wear",
        subhead: "Clean fits, breathable fabrics, and trending colors.",
        gradient: "from-emerald-500/20 via-white/5 to-sky-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "shirts",
      type: "category",
      title: "Shirts",
      hindiTitle: "शर्ट",
      banner: {
        eyebrow: "Formal • Casual • Party",
        headline: "Shirts that look premium from first glance",
        subhead: "Sharp collars, modern fits, and rich colors.",
        gradient: "from-amber-500/20 via-white/5 to-rose-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "pants",
      type: "category",
      title: "Pants",
      hindiTitle: "पैंट",
      banner: {
        eyebrow: "Slim • Taper • Relaxed",
        headline: "Pants that elevate your look",
        subhead: "Comfort stretch with a clean silhouette.",
        gradient: "from-sky-500/15 via-white/5 to-violet-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "mixed-items",
      type: "category",
      title: "Mixed Items",
      hindiTitle: "मिक्स आइटम्स",
      banner: {
        eyebrow: "Combos • Essentials • New",
        headline: "A mix of premium trendy picks",
        subhead: "Best value, best variety—updated often.",
        gradient: "from-fuchsia-500/15 via-white/5 to-amber-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "trending",
      type: "category",
      title: "Trending",
      hindiTitle: "ट्रेंडिंग",
      banner: {
        eyebrow: "Hot right now",
        headline: "Trending styles everyone’s buying",
        subhead: "Premium look, on-point fits.",
        gradient: "from-rose-500/15 via-white/5 to-amber-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "new-arrivals",
      type: "category",
      title: "New Arrivals",
      hindiTitle: "न्यू अराइवल्स",
      banner: {
        eyebrow: "Fresh drops",
        headline: "New arrivals this week",
        subhead: "Be the first to wear the latest.",
        gradient: "from-amber-500/15 via-white/5 to-sky-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "summer-special",
      type: "category",
      title: "Summer Special",
      hindiTitle: "समर स्पेशल",
      banner: {
        eyebrow: "Lightweight • Breathable",
        headline: "Summer special premium collection",
        subhead: "Cool fabrics and bright, trendy colors.",
        gradient: "from-lime-500/15 via-white/5 to-sky-500/10",
      },
      category: { defaultSort: "relevance", showFilters: true },
    },
    {
      slug: "offers",
      type: "category",
      title: "Offers",
      hindiTitle: "ऑफर्स",
      banner: {
        eyebrow: "Deals & discounts",
        headline: "Best offers today",
        subhead: "Grab discounted picks while stock lasts.",
        gradient: "from-amber-500/20 via-white/5 to-emerald-500/10",
      },
      category: { defaultSort: "priceLowToHigh", showFilters: true },
    },

    {
      slug: "about",
      type: "info",
      title: "About",
      hindiTitle: "हमारे बारे में",
      banner: {
        eyebrow: "Sanware Collection",
        headline: "Premium menswear, curated for style",
        subhead:
          "We focus on trendy fits, premium look, and value—so you always step out confident.",
        gradient: "from-amber-500/15 via-white/5 to-rose-500/10",
      },
      infoBlocks: [
        {
          title: "What we sell",
          items: [
            "Premium trendy men collection",
            "Shirts, Pants, Lowers, and Mixed Items",
            "New arrivals and seasonal specials",
          ],
        },
        {
          title: "Our promise",
          items: ["Good quality", "Fresh designs", "Friendly support"],
        },
      ],
    },
    {
      slug: "address",
      type: "info",
      title: "Address",
      hindiTitle: "पता",
      banner: {
        eyebrow: "Visit our store",
        headline: "Find Sanware Collection on Maps",
        subhead: "Tap the map link for directions.",
        gradient: "from-sky-500/15 via-white/5 to-amber-500/10",
      },
      infoBlocks: [],
    },
    {
      slug: "openings",
      type: "info",
      title: "Openings",
      hindiTitle: "खुलने का समय",
      banner: {
        eyebrow: "Timings",
        headline: "Store openings & timings",
        subhead: "Latest timings shared on WhatsApp.",
        gradient: "from-emerald-500/15 via-white/5 to-amber-500/10",
      },
      infoBlocks: [],
    },
    {
      slug: "why-to-choose-us",
      type: "info",
      title: "Why to choose us",
      hindiTitle: "हमें क्यों चुनें",
      banner: {
        eyebrow: "Why Sanware",
        headline: "Premium look. Smart pricing.",
        subhead: "Quality-first selection with trendy fits and honest deals.",
        gradient: "from-rose-500/15 via-white/5 to-sky-500/10",
      },
      infoBlocks: [
        {
          title: "Premium look from first wear",
          description:
            "We curate pieces with clean stitching, modern fits, and rich colors.",
        },
        {
          title: "Deals that make sense",
          description:
            "Offers are clearly marked with discount and coupon details.",
        },
        {
          title: "Fast response",
          description:
            "Join WhatsApp for latest drops, offers, and quick support.",
        },
      ],
    },
  ] satisfies PageConfig[],

  products: [
    {
      id: "sw-shirt-001",
      title: "Premium Check Shirt",
      hindiTitle: "प्रीमियम चेक शर्ट",
      categorySlugs: ["shirts", "trending"],
      image: {
        alt: "Premium Check Shirt",
        gradient: "from-amber-500/20 via-white/5 to-rose-500/10",
      },
      price: 999,
      offerPrice: 799,
      discount: { enabled: true, couponAllowed: true, couponCode: "SANWARE100" },
      tags: ["trending", "best seller"],
      description: "Modern fit check shirt with premium feel and sharp collar.",
    },
    {
      id: "sw-shirt-002",
      title: "Solid Party Shirt",
      hindiTitle: "सॉलिड पार्टी शर्ट",
      categorySlugs: ["shirts", "new-arrivals"],
      image: {
        alt: "Solid Party Shirt",
        gradient: "from-rose-500/15 via-white/5 to-amber-500/10",
      },
      price: 1099,
      offerPrice: 899,
      discount: { enabled: true, couponAllowed: true, couponCode: "PARTY50" },
      tags: ["new", "party"],
      description: "Premium solid shirt with trendy fit for parties and outings.",
    },
    {
      id: "sw-shirt-003",
      title: "Formal Micro-Print Shirt",
      hindiTitle: "फॉर्मल माइक्रो-प्रिंट शर्ट",
      categorySlugs: ["shirts", "offers"],
      image: {
        alt: "Formal Micro-Print Shirt",
        gradient: "from-sky-500/12 via-white/5 to-violet-500/10",
      },
      price: 1199,
      offerPrice: 949,
      discount: { enabled: true, couponAllowed: false },
      tags: ["formal", "offer"],
      description: "Elegant micro-print with sharp collar and premium finish.",
    },
    {
      id: "sw-pant-001",
      title: "Slim Fit Stretch Pant",
      hindiTitle: "स्लिम फिट स्ट्रेच पैंट",
      categorySlugs: ["pants", "mixed-items"],
      image: {
        alt: "Slim Fit Stretch Pant",
        gradient: "from-sky-500/15 via-white/5 to-violet-500/10",
      },
      price: 1299,
      offerPrice: 1099,
      discount: { enabled: true, couponAllowed: false },
      tags: ["premium", "office"],
      description: "Comfort stretch slim pant with a clean premium silhouette.",
    },
    {
      id: "sw-pant-002",
      title: "Classic Tapered Pant",
      hindiTitle: "क्लासिक टेपर पैंट",
      categorySlugs: ["pants", "trending"],
      image: {
        alt: "Classic Tapered Pant",
        gradient: "from-violet-500/12 via-white/5 to-sky-500/10",
      },
      price: 1399,
      offerPrice: 1199,
      discount: { enabled: true, couponAllowed: true, couponCode: "PANT100" },
      tags: ["trending", "smart"],
      description: "Tapered premium pant that matches shirts and tees easily.",
    },
    {
      id: "sw-pant-003",
      title: "Relaxed Fit Cargo Pant",
      hindiTitle: "रिलैक्स्ड फिट कार्गो पैंट",
      categorySlugs: ["pants", "new-arrivals", "summer-special"],
      image: {
        alt: "Relaxed Fit Cargo Pant",
        gradient: "from-lime-500/12 via-white/5 to-sky-500/10",
      },
      price: 1599,
      offerPrice: 1399,
      discount: { enabled: true, couponAllowed: false },
      tags: ["new", "cargo"],
      description: "Trendy cargo pant with comfortable relaxed premium fit.",
    },
    {
      id: "sw-lower-001",
      title: "Streetwear Lower",
      hindiTitle: "स्ट्रीटवियर लोअर",
      categorySlugs: ["lower", "new-arrivals"],
      image: {
        alt: "Streetwear Lower",
        gradient: "from-emerald-500/15 via-white/5 to-sky-500/10",
      },
      price: 799,
      offerPrice: 649,
      discount: { enabled: true, couponAllowed: true, couponCode: "LOWER50" },
      tags: ["new", "comfort"],
      description: "Breathable lower with premium look and everyday comfort.",
    },
    {
      id: "sw-lower-002",
      title: "Premium Cotton Lower",
      hindiTitle: "प्रीमियम कॉटन लोअर",
      categorySlugs: ["lower", "offers"],
      image: {
        alt: "Premium Cotton Lower",
        gradient: "from-emerald-500/12 via-white/5 to-amber-500/10",
      },
      price: 899,
      offerPrice: 699,
      discount: { enabled: true, couponAllowed: true, couponCode: "LOWER30" },
      tags: ["offer", "daily"],
      description: "Soft cotton lower with premium stitching and clean look.",
    },
    {
      id: "sw-lower-003",
      title: "Athleisure Taper Lower",
      hindiTitle: "एथलीज़र टेपर लोअर",
      categorySlugs: ["lower", "trending", "summer-special"],
      image: {
        alt: "Athleisure Taper Lower",
        gradient: "from-sky-500/10 via-white/5 to-emerald-500/10",
      },
      price: 999,
      offerPrice: 799,
      discount: { enabled: true, couponAllowed: false },
      tags: ["trending", "athleisure"],
      description: "Taper lower for gym + street—premium feel, easy movement.",
    },
    {
      id: "sw-summer-001",
      title: "Summer Linen Shirt",
      hindiTitle: "समर लिनेन शर्ट",
      categorySlugs: ["summer-special", "shirts", "offers"],
      image: {
        alt: "Summer Linen Shirt",
        gradient: "from-lime-500/15 via-white/5 to-sky-500/10",
      },
      price: 1199,
      offerPrice: 899,
      discount: { enabled: true, couponAllowed: true, couponCode: "SUMMER10" },
      tags: ["summer", "lightweight"],
      description: "Lightweight linen blend shirt for summer comfort and style.",
    },
    {
      id: "sw-summer-002",
      title: "Summer Printed Shirt",
      hindiTitle: "समर प्रिंटेड शर्ट",
      categorySlugs: ["summer-special", "new-arrivals", "shirts"],
      image: {
        alt: "Summer Printed Shirt",
        gradient: "from-lime-500/12 via-white/5 to-amber-500/10",
      },
      price: 1099,
      offerPrice: 899,
      discount: { enabled: true, couponAllowed: true, couponCode: "SUMMER50" },
      tags: ["summer", "new"],
      description: "Breathable printed shirt with premium trendy summer vibe.",
    },
    {
      id: "sw-summer-003",
      title: "Lightweight Summer Pant",
      hindiTitle: "हल्की समर पैंट",
      categorySlugs: ["summer-special", "pants", "offers"],
      image: {
        alt: "Lightweight Summer Pant",
        gradient: "from-sky-500/10 via-white/5 to-lime-500/10",
      },
      price: 1499,
      offerPrice: 1199,
      discount: { enabled: true, couponAllowed: false },
      tags: ["summer", "comfort"],
      description: "Lightweight pant for summer with premium fall and comfort.",
    },
    {
      id: "sw-mix-001",
      title: "Combo: Tee + Pant",
      hindiTitle: "कॉम्बो: टी + पैंट",
      categorySlugs: ["mixed-items", "offers"],
      image: {
        alt: "Combo: Tee + Pant",
        gradient: "from-fuchsia-500/15 via-white/5 to-amber-500/10",
      },
      price: 1999,
      offerPrice: 1499,
      discount: { enabled: true, couponAllowed: false },
      tags: ["combo", "value"],
      description: "Value combo with premium look—limited stock.",
    },
    {
      id: "sw-mix-002",
      title: "Combo: Shirt + Pant",
      hindiTitle: "कॉम्बो: शर्ट + पैंट",
      categorySlugs: ["mixed-items", "offers", "trending"],
      image: {
        alt: "Combo: Shirt + Pant",
        gradient: "from-fuchsia-500/12 via-white/5 to-sky-500/10",
      },
      price: 2499,
      offerPrice: 1899,
      discount: { enabled: true, couponAllowed: true, couponCode: "COMBO100" },
      tags: ["combo", "trending"],
      description: "Premium combo set—best value for a complete look.",
    },
    {
      id: "sw-mix-003",
      title: "Essentials Pack (2 Tees)",
      hindiTitle: "एसेंशियल्स पैक (2 टी)",
      categorySlugs: ["mixed-items", "new-arrivals"],
      image: {
        alt: "Essentials Pack (2 Tees)",
        gradient: "from-amber-500/12 via-white/5 to-emerald-500/10",
      },
      price: 999,
      offerPrice: 799,
      discount: { enabled: true, couponAllowed: false },
      tags: ["new", "value"],
      description: "Two premium tees pack with trendy fit—everyday ready.",
    },
    {
      id: "sw-trend-002",
      title: "Overshirt Jacket (Trending)",
      hindiTitle: "ओवरशर्ट जैकेट (ट्रेंडिंग)",
      categorySlugs: ["trending", "shirts", "offers"],
      image: {
        alt: "Overshirt Jacket (Trending)",
        gradient: "from-rose-500/12 via-white/5 to-amber-500/10",
      },
      price: 1799,
      offerPrice: 1499,
      discount: { enabled: true, couponAllowed: true, couponCode: "TREND150" },
      tags: ["trending", "premium"],
      description: "Trending overshirt style jacket with premium street look.",
    },
    {
      id: "sw-new-002",
      title: "New Drop: Textured Shirt",
      hindiTitle: "न्यू ड्रॉप: टेक्सचर्ड शर्ट",
      categorySlugs: ["new-arrivals", "shirts", "trending"],
      image: {
        alt: "New Drop: Textured Shirt",
        gradient: "from-amber-500/12 via-white/5 to-sky-500/10",
      },
      price: 1299,
      offerPrice: 1099,
      discount: { enabled: true, couponAllowed: false },
      tags: ["new", "trending"],
      description: "Premium textured shirt with standout look and clean finish.",
    },
    {
      id: "sw-new-003",
      title: "New Drop: Smart Polo",
      hindiTitle: "न्यू ड्रॉप: स्मार्ट पोलो",
      categorySlugs: ["new-arrivals", "offers"],
      image: {
        alt: "New Drop: Smart Polo",
        gradient: "from-sky-500/10 via-white/5 to-violet-500/10",
      },
      price: 999,
      offerPrice: 849,
      discount: { enabled: true, couponAllowed: true, couponCode: "NEW50" },
      tags: ["new", "smart"],
      description: "Premium polo with trendy fit—perfect for daily premium look.",
    },
  ] satisfies Product[],
} as const;

export function getPageConfig(slug: string): PageConfig | undefined {
  return (siteData.pages as PageConfig[]).find((p) => p.slug === slug);
}

export function getProductsBySlug(slug: string): Product[] {
  if (slug === "offers") {
    return (siteData.products as Product[]).filter((p) => p.discount.enabled);
  }
  return (siteData.products as Product[]).filter((p) =>
    p.categorySlugs.includes(slug),
  );
}

export function getProductById(id: string): Product | undefined {
  return (siteData.products as Product[]).find((p) => p.id === id);
}

export function formatPriceINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

