export const SITE = {
  name: "Stones Gallery",
  domain: "stonesgallery.in",
  url: "https://stonesgallery.in",
  defaultTitle: "Stones Gallery | Premium Marble Artistry & Sculptures in Bangalore",
  defaultDescription:
    "Stones Gallery crafts exquisite marble statues and sculptures in Bangalore. Hindu religious idols, custom marble sculptures, decorative artifacts, and architectural elements. Premium craftsmanship • Pan‑India delivery.",
  defaultImage: "/placeholder.svg",
  twitterHandle: "@stonesgallery",
  locale: "en_IN",
};

export const buildCanonical = (path?: string) => {
  if (!path) return SITE.url + "/";
  try {
    // Ensure single leading slash
    const clean = path.startsWith("/") ? path : `/${path}`;
    return `${SITE.url}${clean}`;
  } catch {
    return SITE.url + "/";
  }
};

export type JsonLd = Record<string, any> | Record<string, any>[];

