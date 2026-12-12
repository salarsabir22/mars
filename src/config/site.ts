/**
 * Single source of truth for business details.
 * Anything marked `placeholder` is unconfirmed and must be listed in docs/PLACEHOLDERS.md.
 */

export const site = {
  name: "MARS Evergreen Garden LLC",
  shortName: "MARS Evergreen",
  tagline: "Grown in Dubai. Supplied to the trade.",
  description:
    "Palms, trees, shrubs, ground covers and UAE native plants for landscaping contractors, developers and landscape architects. Grown at our nursery in Warsan, Dubai, and imported to order.",
  legal: {
    locality: "Warsan 3",
    city: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
  },
  address: {
    line: "Warsan 3, Dubai, United Arab Emirates",
    street: "Warsan 3",
    locality: "Dubai",
    region: "Dubai",
    country: "AE",
  },
  phoneDisplay: "+971 56 891 8269",
  phoneE164: "+971568918269",
  whatsapp: "971568918269",
  email: "contact@marsgarden.ae",
  domain: "marsgarden.ae",
  url: "https://marsgarden.ae",
  importCountries: 6,
  /** Unconfirmed: [Confirm with MARS] */
  hours: null,
  /** Unconfirmed: [Confirm with MARS] */
  foundedYear: null,
  /** Unconfirmed: [Confirm with MARS] */
  nurserySize: null,
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const navItems = [
  { href: "/catalogue", labelKey: "catalogue" },
  { href: "/uae-native", labelKey: "native" },
  { href: "/services", labelKey: "services" },
  { href: "/trade", labelKey: "trade" },
  { href: "/about", labelKey: "about" },
  { href: "/contact", labelKey: "contact" },
] as const;
