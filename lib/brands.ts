export type BrandSlug =
  | "thinkfortune-co"
  | "chauke-co"
  | "dev-space-labs"
  | "reserve-bank-blueprint"
  | "tree-home-cloud"
  | "house-of-vanity";

export type BrandConfig = {
  slug: BrandSlug;
  displayName: string;
  shortName?: string;
  description: string;
  route: string;
  logos: {
    light: string;
    dark?: string;
    square?: string;
  };
  cssVars: {
    "--brand-primary": string;
    "--brand-accent": string;
    "--brand-bg": string;
    "--brand-fg": string;
    "--brand-card": string;
    "--brand-muted": string;
    "--brand-border": string;
    "--brand-ring": string;
  };
  darkCssVars?: Partial<BrandConfig["cssVars"]>;
};

export const BRANDS: Record<BrandSlug, BrandConfig> = {
  "thinkfortune-co": {
    slug: "thinkfortune-co",
    displayName: "ThinkFortune Co.",
    shortName: "ThinkFortune",
    description:
      "Parent entity for the ThinkFortune ecosystem; strategy-first umbrella brand.",
    route: "/brand/thinkfortune-co",
    logos: {
      light: "/placeholder-logo.svg",
      dark: "/placeholder-logo.svg",
    },
    cssVars: {
      "--brand-primary": "#283593",
      "--brand-accent": "#D4AF37",
      "--brand-bg": "#0B0C10",
      "--brand-fg": "#F5F7FA",
      "--brand-card": "#111317",
      "--brand-muted": "#1A1D23",
      "--brand-border": "#263043",
      "--brand-ring": "#D4AF37",
    },
    darkCssVars: {
      "--brand-bg": "#0A0B0E",
      "--brand-card": "#101218",
    },
  },
  "chauke-co": {
    slug: "chauke-co",
    displayName: "Chauke Co.",
    shortName: "Chauke",
    description:
      "Personal brand of Fortune Chauke — spark sessions, strategy and advisory.",
    route: "/brand/chauke-co",
    logos: {
      light: "/logo-light-and-gold.png",
      dark: "/logo-light-and-gold.png",
    },
    cssVars: {
      "--brand-primary": "#D4AF37",
      "--brand-accent": "#1F2937",
      "--brand-bg": "#0B0B0B",
      "--brand-fg": "#FAFAFA",
      "--brand-card": "#111111",
      "--brand-muted": "#1A1A1A",
      "--brand-border": "#2A2A2A",
      "--brand-ring": "#D4AF37",
    },
  },
  "dev-space-labs": {
    slug: "dev-space-labs",
    displayName: "Development Space Laboratories",
    shortName: "DSL",
    description:
      "Workshops, courses, and mentorship — employable skills and thinking systems.",
    route: "/brand/dev-space-labs",
    logos: {
      light: "/placeholder-logo.svg",
    },
    cssVars: {
      "--brand-primary": "#10B981",
      "--brand-accent": "#14B8A6",
      "--brand-bg": "#06110D",
      "--brand-fg": "#ECFDF5",
      "--brand-card": "#0B1813",
      "--brand-muted": "#0F1F19",
      "--brand-border": "#0F2A21",
      "--brand-ring": "#10B981",
    },
  },
  "reserve-bank-blueprint": {
    slug: "reserve-bank-blueprint",
    displayName: "Reserve Bank Blueprint",
    shortName: "RBB",
    description:
      "Finance, investing, and trading education — structured, risk-aware learning.",
    route: "/brand/reserve-bank-blueprint",
    logos: {
      light: "/placeholder-logo.svg",
    },
    cssVars: {
      "--brand-primary": "#2563EB",
      "--brand-accent": "#0EA5E9",
      "--brand-bg": "#061022",
      "--brand-fg": "#EAF2FF",
      "--brand-card": "#0A1630",
      "--brand-muted": "#0E1E40",
      "--brand-border": "#102454",
      "--brand-ring": "#2563EB",
    },
  },
  "tree-home-cloud": {
    slug: "tree-home-cloud",
    displayName: "Tree Home Cloud",
    shortName: "THC",
    description:
      "App hosting on Kubernetes with Cloudflare, S3 storage, DBs, and static hosting.",
    route: "/brand/tree-home-cloud",
    logos: {
      light: "/placeholder-logo.svg",
    },
    cssVars: {
      "--brand-primary": "#7C3AED",
      "--brand-accent": "#06B6D4",
      "--brand-bg": "#0D0A16",
      "--brand-fg": "#F3EFFF",
      "--brand-card": "#140F22",
      "--brand-muted": "#1B1630",
      "--brand-border": "#2A2250",
      "--brand-ring": "#7C3AED",
    },
  },
  "house-of-vanity": {
    slug: "house-of-vanity",
    displayName: "House of Vanity",
    shortName: "HoV",
    description:
      "Exploratory lifestyle/beauty concept — TBD scope and positioning.",
    route: "/brand/house-of-vanity",
    logos: {
      light: "/placeholder-logo.svg",
    },
    cssVars: {
      "--brand-primary": "#DB2777",
      "--brand-accent": "#F43F5E",
      "--brand-bg": "#160912",
      "--brand-fg": "#FFF0F5",
      "--brand-card": "#200F1A",
      "--brand-muted": "#2A1522",
      "--brand-border": "#3A1D2F",
      "--brand-ring": "#DB2777",
    },
  },
};

export function isBrandSlug(value: string): value is BrandSlug {
  return value in BRANDS;
}

export const DEFAULT_BRAND: BrandSlug = "thinkfortune-co";

