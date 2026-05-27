export type SkillStatus = "draft" | "in_review" | "public" | "paused";
export type SubscriptionStatus =
  | "pending"
  | "active"
  | "paused"
  | "refused"
  | "canceled";
export type SourceKind = "book" | "pdf" | "article" | "url" | "doc";
export type SourceState = "indexed" | "processing" | "error";

export type PackageId = "standard" | "professional" | "signature";
export type TokenTierId = "10M" | "25M" | "50M";

export interface Author {
  id: string;
  handle: string;
  name: string;
  initials: string;
  headline: string;
  bio: string;
  credentials: string[];
  verified: boolean;
  payoutSplit: { author: number; publisher: number; agent: number };
  photoUrl?: string;
}

export interface Source {
  id: string;
  title: string;
  kind: SourceKind;
  state: SourceState;
  pages?: number;
  addedAt: string;
  licensed: boolean;
}

export interface Skill {
  id: string;
  slug: string;
  authorId: string;
  name: string;
  category: string;
  status: SkillStatus;
  expertise: string;
  does: string[];
  doesNot: string[];
  scopeIn: string[];
  scopeOut: string[];
  sources: Source[];
  sampleQueries: { q: string; a: string; citations: string[] }[];
  pricing: {
    package: PackageId;
    basePrice: number; // monthly USD at 10M tokens
    upgrades: { tier: TokenTierId; price: number }[];
  };
  lastUpdated: string;
  activeSubscribers: number;
  mtdRevenueGross: number;
}

export interface Brand {
  id: string;
  name: string;
  category: string;
  verified: boolean;
}

export interface Subscription {
  id: string;
  brandId: string;
  skillId: string;
  package: PackageId;
  tier: TokenTierId;
  status: SubscriptionStatus;
  intendedUse: string;
  tokensUsed: number;
  tokensAllowed: number;
  mtdSpend: number;
  startedAt: string;
  nextRenewal?: string;
  requestedAt?: string;
}

export interface InboxEvent {
  id: string;
  kind: "subscription_request" | "tier_upgrade" | "usage_alert" | "system";
  brandId?: string;
  skillId?: string;
  message: string;
  createdAt: string;
  read: boolean;
  status?: SubscriptionStatus;
}

// ─── Packages (catalog) ──────────────────────────────────────────────

export const PACKAGES: {
  id: PackageId;
  name: string;
  tagline: string;
  basePrice: number;
}[] = [
  {
    id: "standard",
    name: "Standard",
    tagline: "For emerging experts",
    basePrice: 240,
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "For established authors",
    basePrice: 480,
  },
  {
    id: "signature",
    name: "Signature",
    tagline: "For category leaders",
    basePrice: 960,
  },
];

export const TOKEN_TIER_DELTAS: Record<PackageId, Record<TokenTierId, number>> =
  {
    standard: { "10M": 0, "25M": 360, "50M": 640 },
    professional: { "10M": 0, "25M": 640, "50M": 1120 },
    signature: { "10M": 0, "25M": 1120, "50M": 1980 },
  };

export const COMMISSION_RATE = 0.2;

// ─── Seed authors ────────────────────────────────────────────────────

export const AUTHORS: Author[] = [
  {
    id: "a_stewart",
    handle: "martha-stewart",
    name: "Martha Stewart",
    initials: "MS",
    headline: "Cooking, gardening, decorating",
    bio: "Lifestyle expert. Nearly four decades of editorial work across food, home, and garden.",
    credentials: [
      "100+ published cookbooks",
      "Founder, Martha Stewart Living",
      "Emmy Award (Lifetime Achievement)",
    ],
    verified: true,
    payoutSplit: { author: 70, publisher: 25, agent: 5 },
    photoUrl: "https://i.pravatar.cc/480?img=49",
  },
  {
    id: "a_ferriss",
    handle: "tim-ferriss",
    name: "Tim Ferriss",
    initials: "TF",
    headline: "Personal finance, productivity, optimization",
    bio: "Author, investor, and podcaster focused on systems for high performance.",
    credentials: [
      "Author, The 4-Hour Workweek",
      "Host, The Tim Ferriss Show",
    ],
    verified: true,
    payoutSplit: { author: 80, publisher: 0, agent: 20 },
    photoUrl: "https://i.pravatar.cc/480?img=12",
  },
  {
    id: "a_kondo",
    handle: "marie-kondo",
    name: "Marie Kondo",
    initials: "MK",
    headline: "Decluttering, home organization",
    bio: "Founder of the KonMari Method™ and author on the art of tidying.",
    credentials: [
      "Author, The Life-Changing Magic of Tidying Up",
      "Founder, KonMari Media",
    ],
    verified: true,
    payoutSplit: { author: 70, publisher: 30, agent: 0 },
    photoUrl: "https://i.pravatar.cc/480?img=47",
  },
  {
    id: "a_pollan",
    handle: "michael-pollan",
    name: "Michael Pollan",
    initials: "MP",
    headline: "Food systems, nutrition, agriculture",
    bio: "Author and journalist covering the intersection of nature and culture.",
    credentials: [
      "Author, The Omnivore's Dilemma",
      "Professor, Harvard Kennedy School",
    ],
    verified: true,
    payoutSplit: { author: 75, publisher: 20, agent: 5 },
    photoUrl: "https://i.pravatar.cc/480?img=33",
  },
  {
    id: "a_marlow",
    handle: "anais-marlow",
    name: "Anaïs Marlow",
    initials: "AM",
    headline: "French country cooking & entertaining",
    bio: "Cookbook author and editorial voice on regional French home cooking, gathered from two decades living and writing from Provence.",
    credentials: [
      "Author, A Provençal Year",
      "James Beard Award nominee, 2022",
      "Columnist, Saveur",
    ],
    verified: true,
    payoutSplit: { author: 75, publisher: 20, agent: 5 },
    photoUrl: "https://i.pravatar.cc/480?img=5",
  },
  {
    id: "a_petersen",
    handle: "camille-petersen",
    name: "Camille Petersen",
    initials: "CP",
    headline: "Nordic interiors & quiet design",
    bio: "Copenhagen-based interior designer and editorial writer on the principles of Scandinavian minimalism.",
    credentials: [
      "Author, The Quiet Room",
      "Former design editor, Bo Bedre",
    ],
    verified: true,
    payoutSplit: { author: 80, publisher: 15, agent: 5 },
    photoUrl: "https://i.pravatar.cc/480?img=44",
  },
  {
    id: "a_okafor",
    handle: "david-okafor",
    name: "David Okafor",
    initials: "DO",
    headline: "Slow travel & place writing",
    bio: "Travel essayist and former foreign correspondent. Writes on cities, hospitality, and the ethics of contemporary travel.",
    credentials: [
      "Author, Letters from the Continent",
      "Former foreign correspondent, Reuters",
    ],
    verified: true,
    payoutSplit: { author: 85, publisher: 0, agent: 15 },
    photoUrl: "https://i.pravatar.cc/480?img=68",
  },
  {
    id: "a_tanaka",
    handle: "yuna-tanaka",
    name: "Yuna Tanaka",
    initials: "YT",
    headline: "Japanese seasonal living & tea",
    bio: "Tea master and writer on the rhythms of Japanese domestic life — kaiseki, seasonality, and small ritual.",
    credentials: [
      "Author, A Kyoto Kitchen Year",
      "Tea master (Urasenke)",
    ],
    verified: true,
    payoutSplit: { author: 80, publisher: 20, agent: 0 },
    photoUrl: "https://i.pravatar.cc/480?img=26",
  },
  {
    id: "a_reeves",
    handle: "marcus-reeves",
    name: "Marcus Reeves",
    initials: "MR",
    headline: "Household finance & retirement planning",
    bio: "Former portfolio manager and personal-finance educator. Writes for individuals, not institutions.",
    credentials: [
      "CFA",
      "Author, The Patient Portfolio",
      "Columnist, MarketWatch",
    ],
    verified: true,
    payoutSplit: { author: 70, publisher: 20, agent: 10 },
    photoUrl: "https://i.pravatar.cc/480?img=15",
  },
  {
    id: "a_shah",
    handle: "priya-shah",
    name: "Priya Shah",
    initials: "PS",
    headline: "Founder economics & startup finance",
    bio: "Operator and angel investor. Writes on cap tables, dilution, and the financial reality of building a company.",
    credentials: [
      "Former CFO, Series-C SaaS",
      "Lecturer, Stanford GSB",
    ],
    verified: true,
    payoutSplit: { author: 90, publisher: 0, agent: 10 },
    photoUrl: "https://i.pravatar.cc/480?img=32",
  },
  {
    id: "a_lindqvist",
    handle: "henrik-lindqvist",
    name: "Henrik Lindqvist",
    initials: "HL",
    headline: "Macro markets & global strategy",
    bio: "Former central bank economist. Writes on global macro, rates, and the underlying mechanics of policy.",
    credentials: [
      "PhD Economics, LSE",
      "Former economist, Riksbank",
      "Author, The Reluctant Hike",
    ],
    verified: true,
    payoutSplit: { author: 75, publisher: 25, agent: 0 },
    photoUrl: "https://i.pravatar.cc/480?img=53",
  },
  {
    id: "a_whitman",
    handle: "sarah-whitman",
    name: "Dr. Sarah Whitman",
    initials: "SW",
    headline: "Sleep science & circadian health",
    bio: "Sleep researcher and clinician. Translates the science of circadian biology into practical guidance.",
    credentials: [
      "MD, PhD",
      "Director, Whitman Sleep Lab",
      "Author, Night Mind",
    ],
    verified: true,
    payoutSplit: { author: 75, publisher: 20, agent: 5 },
    photoUrl: "https://i.pravatar.cc/480?img=20",
  },
  {
    id: "a_bendavid",
    handle: "lior-bendavid",
    name: "Lior Ben-David",
    initials: "LB",
    headline: "Functional movement & longevity",
    bio: "Physical therapist and longevity researcher. Writes on movement, mobility, and the aging body.",
    credentials: [
      "DPT, NSCA-CSCS",
      "Author, The Long Walk",
    ],
    verified: true,
    payoutSplit: { author: 85, publisher: 0, agent: 15 },
    photoUrl: "https://i.pravatar.cc/480?img=60",
  },
  {
    id: "a_carter",
    handle: "aisha-carter",
    name: "Aisha Carter",
    initials: "AC",
    headline: "Mental health & stress resilience",
    bio: "Clinical psychologist focused on resilience, burnout, and modern stress. Editorial voice for the everyday reader.",
    credentials: [
      "PhD Clinical Psychology",
      "Author, A Quiet Mind",
      "Contributor, The Atlantic",
    ],
    verified: true,
    payoutSplit: { author: 80, publisher: 15, agent: 5 },
    photoUrl: "https://i.pravatar.cc/480?img=38",
  },
];

// ─── Seed skills ─────────────────────────────────────────────────────

const sampleSources = (prefix: string): Source[] => [
  {
    id: `${prefix}-s1`,
    title: "Foundations — collected works (PDF)",
    kind: "book",
    state: "indexed",
    pages: 412,
    addedAt: "2026-03-04",
    licensed: true,
  },
  {
    id: `${prefix}-s2`,
    title: "Decade of monthly columns",
    kind: "article",
    state: "indexed",
    pages: 1240,
    addedAt: "2026-03-10",
    licensed: true,
  },
  {
    id: `${prefix}-s3`,
    title: "Selected lectures (transcripts)",
    kind: "doc",
    state: "indexed",
    pages: 86,
    addedAt: "2026-04-02",
    licensed: true,
  },
  {
    id: `${prefix}-s4`,
    title: "Authoring notes & marginalia",
    kind: "doc",
    state: "processing",
    pages: 38,
    addedAt: "2026-05-19",
    licensed: true,
  },
];

export const SKILLS: Skill[] = [
  {
    id: "sk_stewart_cooking",
    slug: "martha-stewart-cooking",
    authorId: "a_stewart",
    name: "American Home Cooking",
    category: "Cooking",
    status: "public",
    expertise:
      "Source-grounded expertise on seasonal American home cooking — technique, ingredient pairing, menu construction, and entertaining.",
    does: [
      "Surface technique notes from forty years of recipe development",
      "Suggest ingredient pairings grounded in cited sources",
      "Help editors structure menus and seasonal coverage",
      "Provide citations linked to specific cookbook chapters",
    ],
    doesNot: [
      "Write in Martha Stewart's voice or under her byline",
      "Generate content attributable to the author",
      "Replace editorial judgment of the brand's editors",
    ],
    scopeIn: ["Seasonal cooking", "Baking", "Entertaining", "Pantry"],
    scopeOut: ["Restaurant operations", "Commercial baking at scale"],
    sources: sampleSources("sk_stewart_cooking"),
    sampleQueries: [
      {
        q: "What pairs with rhubarb in late spring?",
        a: "Rhubarb's tartness reads best alongside dairy fats and warm spices in late spring menus. Strawberry remains the canonical partner, though the source material consistently pairs rhubarb with cardamom and brown butter for a more developed profile.",
        citations: ["Foundations, ch. 8", "Monthly columns, May 2014"],
      },
    ],
    pricing: {
      package: "signature",
      basePrice: 960,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 1120 },
        { tier: "50M", price: 1980 },
      ],
    },
    lastUpdated: "2026-05-18",
    activeSubscribers: 14,
    mtdRevenueGross: 18_240,
  },
  {
    id: "sk_stewart_gardening",
    slug: "martha-stewart-gardening",
    authorId: "a_stewart",
    name: "Kitchen Garden & Estate Gardening",
    category: "Gardening",
    status: "public",
    expertise:
      "Source-grounded expertise on kitchen-garden design, perennial planning, and estate-scale ornamental gardening.",
    does: [
      "Inform planting calendars by zone",
      "Surface design references from documented gardens",
      "Provide technique notes on pruning, soil, and propagation",
    ],
    doesNot: [
      "Pretend to write garden columns in the author's voice",
      "Issue prescriptive advice for unverified climates",
    ],
    scopeIn: [
      "Temperate-zone gardening",
      "Kitchen gardens",
      "Perennial design",
    ],
    scopeOut: ["Commercial landscaping bidding"],
    sources: sampleSources("sk_stewart_gardening"),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-04-22",
    activeSubscribers: 6,
    mtdRevenueGross: 3_840,
  },
  {
    id: "sk_stewart_decorating",
    slug: "martha-stewart-decorating",
    authorId: "a_stewart",
    name: "Domestic Interiors",
    category: "Decoration",
    status: "draft",
    expertise:
      "Source-grounded expertise on interior arrangement, color palettes, and seasonal decoration — drafted from archival columns.",
    does: ["Inform color and material decisions", "Cite specific archival columns"],
    doesNot: ["Render decoration advice in the author's voice"],
    scopeIn: ["Interior arrangement", "Seasonal decoration"],
    scopeOut: ["Architectural construction advice"],
    sources: sampleSources("sk_stewart_decorating").slice(0, 2),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-22",
    activeSubscribers: 0,
    mtdRevenueGross: 0,
  },
  {
    id: "sk_ferriss_performance",
    slug: "tim-ferriss-performance",
    authorId: "a_ferriss",
    name: "Personal Performance Systems",
    category: "Productivity",
    status: "public",
    expertise:
      "Source-grounded expertise on personal performance, habit design, and decision frameworks drawn from a decade of interviews.",
    does: [
      "Surface interview-grounded frameworks",
      "Inform productivity essays with cited source material",
    ],
    doesNot: [
      "Mimic the author's writing style",
      "Issue medical, financial, or legal advice",
    ],
    scopeIn: ["Habit design", "Decision frameworks", "Interview synthesis"],
    scopeOut: ["Medical guidance", "Personalized financial advice"],
    sources: sampleSources("sk_ferriss_performance"),
    sampleQueries: [],
    pricing: {
      package: "signature",
      basePrice: 960,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 1120 },
        { tier: "50M", price: 1980 },
      ],
    },
    lastUpdated: "2026-05-10",
    activeSubscribers: 22,
    mtdRevenueGross: 27_120,
  },
  {
    id: "sk_kondo_tidying",
    slug: "marie-kondo-tidying",
    authorId: "a_kondo",
    name: "The KonMari Method",
    category: "Home Organization",
    status: "public",
    expertise:
      "Source-grounded expertise on the KonMari Method™ — category-based tidying, decision criteria, and household organization.",
    does: [
      "Explain method principles with chapter citations",
      "Inform editorial coverage of decluttering",
    ],
    doesNot: ["Speak in the author's voice", "Endorse third-party products"],
    scopeIn: ["KonMari method", "Tidying decisions", "Closet & paper systems"],
    scopeOut: ["Industrial storage", "Hoarding clinical guidance"],
    sources: sampleSources("sk_kondo_tidying").slice(0, 3),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-01",
    activeSubscribers: 9,
    mtdRevenueGross: 5_760,
  },
  {
    id: "sk_pollan_food",
    slug: "michael-pollan-food",
    authorId: "a_pollan",
    name: "Food Systems & The American Plate",
    category: "Food & Agriculture",
    status: "public",
    expertise:
      "Source-grounded expertise on industrial food systems, agricultural policy, and the cultural history of eating.",
    does: [
      "Provide policy and history context",
      "Surface citations across two decades of long-form journalism",
    ],
    doesNot: [
      "Speak as the author",
      "Produce dietary prescriptions for individuals",
    ],
    scopeIn: ["Food policy", "Agriculture", "Cultural history of food"],
    scopeOut: ["Personal nutrition prescriptions"],
    sources: sampleSources("sk_pollan_food"),
    sampleQueries: [],
    pricing: {
      package: "signature",
      basePrice: 960,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 1120 },
        { tier: "50M", price: 1980 },
      ],
    },
    lastUpdated: "2026-04-30",
    activeSubscribers: 11,
    mtdRevenueGross: 13_440,
  },
  {
    id: "sk_marlow_french",
    slug: "anais-marlow-french-country",
    authorId: "a_marlow",
    name: "French Country Cooking",
    category: "Cooking",
    status: "public",
    expertise:
      "Source-grounded expertise on regional French home cooking — Provence, Lyon, the Southwest — with attention to seasonal markets and unfussy technique.",
    does: [
      "Surface regional technique notes from twenty years of cookbook work",
      "Inform editorial coverage of French home cooking with citations",
      "Suggest seasonal market-driven menus",
    ],
    doesNot: [
      "Write in the author's voice or under her byline",
      "Replace a brand's editorial direction",
    ],
    scopeIn: ["Provençal cooking", "Lyonnais bistro", "Seasonal markets"],
    scopeOut: ["Pastry chef-level laminated doughs", "Restaurant operations"],
    sources: sampleSources("sk_marlow_french"),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-15",
    activeSubscribers: 7,
    mtdRevenueGross: 4_320,
  },
  {
    id: "sk_petersen_nordic",
    slug: "camille-petersen-nordic",
    authorId: "a_petersen",
    name: "Nordic Interior Practice",
    category: "Decoration",
    status: "public",
    expertise:
      "Source-grounded expertise on Scandinavian interiors — materials, light, and the principles of quiet living spaces.",
    does: [
      "Inform material and color decisions with cited references",
      "Surface design principles drawn from Nordic editorial archives",
    ],
    doesNot: [
      "Render decoration advice in the author's voice",
      "Suggest specific brand-name product purchases",
    ],
    scopeIn: ["Nordic interiors", "Material palettes", "Daylight design"],
    scopeOut: ["Architectural structural advice"],
    sources: sampleSources("sk_petersen_nordic").slice(0, 3),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-08",
    activeSubscribers: 5,
    mtdRevenueGross: 3_120,
  },
  {
    id: "sk_okafor_travel",
    slug: "david-okafor-slow-travel",
    authorId: "a_okafor",
    name: "Slow Travel & Place Writing",
    category: "Lifestyle",
    status: "public",
    expertise:
      "Source-grounded expertise on city writing, hospitality, and the ethics of slow travel — built from a decade of foreign-correspondent work.",
    does: [
      "Inform editorial framing of place-based writing",
      "Surface cultural and historical context with citations",
    ],
    doesNot: [
      "Speak in the author's voice",
      "Issue travel-safety advisories",
    ],
    scopeIn: ["City writing", "Hospitality", "Travel ethics"],
    scopeOut: ["Real-time travel logistics", "Pricing or booking advice"],
    sources: sampleSources("sk_okafor_travel"),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-04-18",
    activeSubscribers: 4,
    mtdRevenueGross: 2_400,
  },
  {
    id: "sk_tanaka_seasonal",
    slug: "yuna-tanaka-seasonal-living",
    authorId: "a_tanaka",
    name: "Japanese Seasonal Living",
    category: "Lifestyle",
    status: "public",
    expertise:
      "Source-grounded expertise on Japanese seasonal living — kaiseki rhythms, tea practice, and small domestic ritual.",
    does: [
      "Inform editorial coverage of Japanese domestic culture",
      "Surface seasonal frameworks with citations",
    ],
    doesNot: [
      "Speak in the author's voice",
      "Make spiritual or religious claims beyond cited sources",
    ],
    scopeIn: ["Seasonal kitchen", "Tea practice", "Domestic ritual"],
    scopeOut: ["Religious instruction", "Tourism recommendations"],
    sources: sampleSources("sk_tanaka_seasonal").slice(0, 3),
    sampleQueries: [],
    pricing: {
      package: "standard",
      basePrice: 240,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 360 },
        { tier: "50M", price: 640 },
      ],
    },
    lastUpdated: "2026-05-02",
    activeSubscribers: 6,
    mtdRevenueGross: 1_920,
  },
  {
    id: "sk_reeves_household",
    slug: "marcus-reeves-household-finance",
    authorId: "a_reeves",
    name: "Household Finance & Retirement",
    category: "Finance",
    status: "public",
    expertise:
      "Source-grounded expertise on household financial planning, asset allocation, and retirement income — for individuals, not institutions.",
    does: [
      "Explain personal-finance frameworks with cited references",
      "Inform editorial coverage with portfolio-construction principles",
    ],
    doesNot: [
      "Provide personalized financial advice",
      "Recommend specific securities",
      "Speak in the author's voice",
    ],
    scopeIn: ["Asset allocation", "Retirement income", "Tax-aware basics"],
    scopeOut: ["Individual portfolio recommendations", "Tax filings"],
    sources: sampleSources("sk_reeves_household"),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-12",
    activeSubscribers: 9,
    mtdRevenueGross: 5_280,
  },
  {
    id: "sk_shah_founder",
    slug: "priya-shah-founder-economics",
    authorId: "a_shah",
    name: "Founder Economics",
    category: "Finance",
    status: "public",
    expertise:
      "Source-grounded expertise on the financial reality of building a startup — cap tables, dilution, runway, and founder-level decisions.",
    does: [
      "Surface cap-table mechanics with cited frameworks",
      "Inform editorial coverage of startup finance",
    ],
    doesNot: [
      "Issue investment recommendations",
      "Speak in the author's voice",
    ],
    scopeIn: ["Cap tables", "Dilution math", "Runway planning"],
    scopeOut: ["Specific deal terms or valuations"],
    sources: sampleSources("sk_shah_founder").slice(0, 3),
    sampleQueries: [],
    pricing: {
      package: "signature",
      basePrice: 960,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 1120 },
        { tier: "50M", price: 1980 },
      ],
    },
    lastUpdated: "2026-05-19",
    activeSubscribers: 12,
    mtdRevenueGross: 14_400,
  },
  {
    id: "sk_lindqvist_macro",
    slug: "henrik-lindqvist-macro",
    authorId: "a_lindqvist",
    name: "Macro Markets & Global Strategy",
    category: "Finance",
    status: "public",
    expertise:
      "Source-grounded expertise on global macro, monetary policy, and the underlying mechanics of rates and currency markets.",
    does: [
      "Inform editorial coverage of macro economics",
      "Provide cited references from central-bank archives",
    ],
    doesNot: [
      "Forecast specific market moves",
      "Speak in the author's voice",
    ],
    scopeIn: ["Monetary policy", "Rates", "Currency markets"],
    scopeOut: ["Trading recommendations", "Single-stock analysis"],
    sources: sampleSources("sk_lindqvist_macro"),
    sampleQueries: [],
    pricing: {
      package: "signature",
      basePrice: 960,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 1120 },
        { tier: "50M", price: 1980 },
      ],
    },
    lastUpdated: "2026-05-10",
    activeSubscribers: 8,
    mtdRevenueGross: 9_600,
  },
  {
    id: "sk_whitman_sleep",
    slug: "sarah-whitman-sleep-science",
    authorId: "a_whitman",
    name: "Sleep Science & Circadian Health",
    category: "Wellness",
    status: "public",
    expertise:
      "Source-grounded expertise on the science of sleep and circadian biology — translated from clinical research into actionable principles.",
    does: [
      "Surface peer-reviewed evidence on sleep behaviors",
      "Inform editorial coverage with cited research",
    ],
    doesNot: [
      "Diagnose individual readers",
      "Speak in the author's voice",
    ],
    scopeIn: ["Sleep architecture", "Circadian rhythm", "Sleep hygiene"],
    scopeOut: ["Clinical diagnosis", "Prescription guidance"],
    sources: sampleSources("sk_whitman_sleep"),
    sampleQueries: [],
    pricing: {
      package: "signature",
      basePrice: 960,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 1120 },
        { tier: "50M", price: 1980 },
      ],
    },
    lastUpdated: "2026-05-21",
    activeSubscribers: 15,
    mtdRevenueGross: 17_280,
  },
  {
    id: "sk_bendavid_movement",
    slug: "lior-bendavid-movement",
    authorId: "a_bendavid",
    name: "Functional Movement & Longevity",
    category: "Wellness",
    status: "public",
    expertise:
      "Source-grounded expertise on functional movement, mobility, and the physiology of healthy aging.",
    does: [
      "Provide movement frameworks with cited research",
      "Inform editorial coverage of longevity and mobility",
    ],
    doesNot: [
      "Prescribe individual training programs",
      "Speak in the author's voice",
    ],
    scopeIn: ["Mobility", "Strength foundations", "Healthy aging"],
    scopeOut: ["Personal training prescriptions", "Injury diagnosis"],
    sources: sampleSources("sk_bendavid_movement").slice(0, 3),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-04",
    activeSubscribers: 6,
    mtdRevenueGross: 3_360,
  },
  {
    id: "sk_carter_mental",
    slug: "aisha-carter-resilience",
    authorId: "a_carter",
    name: "Mental Health & Stress Resilience",
    category: "Wellness",
    status: "public",
    expertise:
      "Source-grounded expertise on stress, burnout, and the psychology of resilience — translated from clinical literature for the everyday reader.",
    does: [
      "Surface evidence-based frameworks with citations",
      "Inform editorial coverage of mental-health topics responsibly",
    ],
    doesNot: [
      "Provide clinical diagnoses",
      "Replace therapeutic relationships",
      "Speak in the author's voice",
    ],
    scopeIn: ["Stress physiology", "Burnout", "Resilience practices"],
    scopeOut: ["Clinical diagnosis", "Crisis intervention"],
    sources: sampleSources("sk_carter_mental"),
    sampleQueries: [],
    pricing: {
      package: "professional",
      basePrice: 480,
      upgrades: [
        { tier: "10M", price: 0 },
        { tier: "25M", price: 640 },
        { tier: "50M", price: 1120 },
      ],
    },
    lastUpdated: "2026-05-16",
    activeSubscribers: 11,
    mtdRevenueGross: 6_240,
  },
];

// ─── Seed brands ─────────────────────────────────────────────────────

export const BRANDS: Brand[] = [
  { id: "b_kinfolk", name: "Kinfolk Editorial", category: "Lifestyle media", verified: true },
  { id: "b_sweetgreen", name: "Sweetgreen Insider", category: "Food brand", verified: true },
  { id: "b_morning_brew", name: "Morning Brew Studio", category: "Business media", verified: true },
  { id: "b_room_co", name: "Room & Co.", category: "Home retail", verified: false },
  { id: "b_grovecollab", name: "Grove Collaborative", category: "DTC", verified: true },
  { id: "b_apt_therapy", name: "Apartment Therapy", category: "Home media", verified: true },
  { id: "b_bon_appetit", name: "Bon Appétit Pro", category: "Food media", verified: true },
  { id: "b_wirecutter", name: "Wirecutter Editorial", category: "Consumer media", verified: true },
  { id: "b_calm", name: "Calm Studios", category: "Wellness brand", verified: true },
];

// ─── Seed subscriptions ──────────────────────────────────────────────

export const SUBSCRIPTIONS: Subscription[] = [
  {
    id: "sub_1",
    brandId: "b_kinfolk",
    skillId: "sk_stewart_cooking",
    package: "signature",
    tier: "25M",
    status: "active",
    intendedUse:
      "Inform our weekly editorial newsletter on seasonal home cooking. Use as a citation-grounded research layer for our editors.",
    tokensUsed: 18_400_000,
    tokensAllowed: 25_000_000,
    mtdSpend: 2080,
    startedAt: "2026-02-12",
    nextRenewal: "2026-06-12",
  },
  {
    id: "sub_2",
    brandId: "b_sweetgreen",
    skillId: "sk_pollan_food",
    package: "signature",
    tier: "10M",
    status: "active",
    intendedUse:
      "Source background for our member newsletter's policy & sourcing segment.",
    tokensUsed: 7_900_000,
    tokensAllowed: 10_000_000,
    mtdSpend: 960,
    startedAt: "2026-01-30",
    nextRenewal: "2026-06-30",
  },
  {
    id: "sub_3",
    brandId: "b_morning_brew",
    skillId: "sk_ferriss_performance",
    package: "professional",
    tier: "10M",
    status: "active",
    intendedUse:
      "Underlying expertise for our productivity vertical's weekly digest.",
    tokensUsed: 9_650_000,
    tokensAllowed: 10_000_000,
    mtdSpend: 480,
    startedAt: "2026-03-04",
    nextRenewal: "2026-06-04",
  },
  {
    id: "sub_4",
    brandId: "b_room_co",
    skillId: "sk_stewart_gardening",
    package: "professional",
    tier: "10M",
    status: "pending",
    intendedUse:
      "Background research for our spring catalog editorial — perennial section.",
    tokensUsed: 0,
    tokensAllowed: 10_000_000,
    mtdSpend: 0,
    startedAt: "",
    requestedAt: "2026-05-25",
  },
  {
    id: "sub_5",
    brandId: "b_grovecollab",
    skillId: "sk_kondo_tidying",
    package: "professional",
    tier: "10M",
    status: "active",
    intendedUse:
      "Citation-grounded research for our subscriber email on home organization.",
    tokensUsed: 3_200_000,
    tokensAllowed: 10_000_000,
    mtdSpend: 480,
    startedAt: "2026-04-09",
    nextRenewal: "2026-06-09",
  },
  {
    id: "sub_6",
    brandId: "b_apt_therapy",
    skillId: "sk_stewart_cooking",
    package: "professional",
    tier: "10M",
    status: "active",
    intendedUse:
      "Sourcing technique references for our weekly home-cooking digest.",
    tokensUsed: 6_400_000,
    tokensAllowed: 10_000_000,
    mtdSpend: 480,
    startedAt: "2026-03-22",
    nextRenewal: "2026-06-22",
  },
  {
    id: "sub_7",
    brandId: "b_bon_appetit",
    skillId: "sk_stewart_cooking",
    package: "signature",
    tier: "10M",
    status: "active",
    intendedUse:
      "Editorial research on seasonal home cooking and entertaining for our membership tier.",
    tokensUsed: 8_750_000,
    tokensAllowed: 10_000_000,
    mtdSpend: 960,
    startedAt: "2026-02-04",
    nextRenewal: "2026-06-04",
  },
  {
    id: "sub_8",
    brandId: "b_wirecutter",
    skillId: "sk_stewart_gardening",
    package: "professional",
    tier: "10M",
    status: "active",
    intendedUse:
      "Background research for our kitchen-garden buying guide updates.",
    tokensUsed: 4_100_000,
    tokensAllowed: 10_000_000,
    mtdSpend: 480,
    startedAt: "2026-04-14",
    nextRenewal: "2026-06-14",
  },
  {
    id: "sub_9",
    brandId: "b_calm",
    skillId: "sk_whitman_sleep",
    package: "signature",
    tier: "25M",
    status: "active",
    intendedUse:
      "Citation-grounded research for our sleep editorial program.",
    tokensUsed: 17_300_000,
    tokensAllowed: 25_000_000,
    mtdSpend: 2080,
    startedAt: "2026-02-20",
    nextRenewal: "2026-06-20",
  },
];

// ─── Inbox / notifications ───────────────────────────────────────────

export const INBOX: InboxEvent[] = [
  {
    id: "ev_1",
    kind: "subscription_request",
    brandId: "b_room_co",
    skillId: "sk_stewart_gardening",
    message: "Room & Co. requested access to Kitchen Garden & Estate Gardening.",
    createdAt: "2026-05-25",
    read: false,
    status: "pending",
  },
  {
    id: "ev_2",
    kind: "usage_alert",
    brandId: "b_morning_brew",
    skillId: "sk_ferriss_performance",
    message:
      "Morning Brew Studio is at 96% of their 10M allowance — they may upgrade soon.",
    createdAt: "2026-05-24",
    read: false,
  },
  {
    id: "ev_3",
    kind: "tier_upgrade",
    brandId: "b_kinfolk",
    skillId: "sk_stewart_cooking",
    message: "Kinfolk Editorial upgraded from 10M to 25M on American Home Cooking.",
    createdAt: "2026-05-20",
    read: true,
  },
  {
    id: "ev_4",
    kind: "system",
    message:
      "Your skill 'Domestic Interiors' is missing a licensed source attestation before it can be published.",
    createdAt: "2026-05-22",
    read: true,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────

export const findAuthor = (id: string) => AUTHORS.find((a) => a.id === id);
export const findAuthorByHandle = (handle: string) =>
  AUTHORS.find((a) => a.handle === handle);
export const findSkill = (id: string) => SKILLS.find((s) => s.id === id);
export const findSkillBySlug = (slug: string) =>
  SKILLS.find((s) => s.slug === slug);
export const findBrand = (id: string) => BRANDS.find((b) => b.id === id);

export const CATEGORIES = [
  "Cooking",
  "Gardening",
  "Decoration",
  "Productivity",
  "Home Organization",
  "Food & Agriculture",
  "Finance",
  "Lifestyle",
  "Wellness",
];

// Currently-signed-in author (mock). In real product this comes from auth.
export const CURRENT_AUTHOR_ID = "a_stewart";
export const CURRENT_BRAND_ID = "b_kinfolk";

export function formatUSD(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}
