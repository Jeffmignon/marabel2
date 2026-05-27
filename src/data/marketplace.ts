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
];

// ─── Seed brands ─────────────────────────────────────────────────────

export const BRANDS: Brand[] = [
  { id: "b_kinfolk", name: "Kinfolk Editorial", category: "Lifestyle media", verified: true },
  { id: "b_sweetgreen", name: "Sweetgreen Insider", category: "Food brand", verified: true },
  { id: "b_morning_brew", name: "Morning Brew Studio", category: "Business media", verified: true },
  { id: "b_room_co", name: "Room & Co.", category: "Home retail", verified: false },
  { id: "b_grovecollab", name: "Grove Collaborative", category: "DTC", verified: true },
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
