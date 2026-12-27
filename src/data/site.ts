/**
 * Fixed business facts (name, founding year, map location…).
 * Phones, WhatsApp, email, address, opening hours, rating and social links are edited
 * by the owners in the admin panel. Their starting values live in `src/lib/shop.ts`,
 * and pages read the live copy with `getShop()` from `src/server/shop.ts`.
 */
export const site = {
  name: "Siri Colour Lab",
  nameKannada: "ಸಿರಿ ಕಲರ್ ಲ್ಯಾಬ್",
  tagline: "For fine prints",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.siricolourlab.com").replace(/\/$/, ""),
  founded: 2013,
  owner: "Shylaja Pradeep",
  /** Husband-and-wife founders shown on the About page (names confirmed 4 Dec 2026). */
  founders: { names: "Shylaja & Pradeep", photo: "/images/founders.webp" },

  geo: { lat: 12.9439745, lng: 77.5706252 },
  mapsPlaceUrl:
    "https://www.google.com/maps/place/SIRI+COLOUR+LAB/@12.9439745,77.5706252,17z/data=!4m6!3m5!1s0x3bae15f2d5c1bb2f:0x442f342d9b62a87!8m2!3d12.9439745!4d77.5706252!16s%2Fg%2F1pp2w_qv9",
  mapsEmbed:
    "https://www.google.com/maps?q=SIRI+COLOUR+LAB,+Bugle+Rock+Rd,+Basavanagudi,+Bengaluru&ll=12.9439745,77.5706252&z=17&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=12.9439745,77.5706252",

  areasServed: [
    "Basavanagudi",
    "Gandhi Bazaar",
    "Jayanagar",
    "Hanumanthanagar",
    "Banashankari",
    "NR Colony",
    "Chamarajpet",
    "Shankarapuram",
    "JP Nagar",
    "Girinagar",
    "Bengaluru",
  ],
} as const;

/** Main navigation. */
export const nav: { href: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/for-photographers", label: "For Studios" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Pages whose top is a dark photo banner: the header starts transparent with light text there. */
export function hasDarkHero(pathname: string) {
  return (
    pathname === "/" ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/gallery" ||
    pathname === "/for-photographers" ||
    pathname === "/about"
  );
}
