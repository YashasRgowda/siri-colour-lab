/**
 * Single source of truth for business details (NAP = Name, Address, Phone).
 * Keep this EXACTLY in sync with the Google Business Profile — consistent NAP
 * across the web is one of the strongest local-SEO signals.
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
  email: "sirilab2013@gmail.com",

  phones: [
    { label: "Mobile", display: "+91 99161 41338", tel: "+919916141338" },
    { label: "Mobile", display: "+91 98804 27273", tel: "+919880427273" },
    { label: "Mobile", display: "+91 88844 00346", tel: "+918884400346" },
    { label: "Office", display: "080 2660 1338", tel: "+918026601338" },
  ],
  /** Primary number used for Call buttons */
  primaryPhone: { display: "+91 99161 41338", tel: "+919916141338" },
  /** WhatsApp number — digits only, with country code. TODO: confirm with client */
  whatsapp: "919916141338",

  address: {
    line1: "#18/55, Ground Floor, E.A.T. Street",
    line2: "Bugle Rock Road, Opp. Cosmos Bank",
    area: "Gandhi Bazaar, Basavanagudi",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560004",
    country: "IN",
  },
  geo: { lat: 12.9439745, lng: 77.5706252 },
  mapsPlaceUrl:
    "https://www.google.com/maps/place/SIRI+COLOUR+LAB/@12.9439745,77.5706252,17z/data=!4m6!3m5!1s0x3bae15f2d5c1bb2f:0x442f342d9b62a87!8m2!3d12.9439745!4d77.5706252!16s%2Fg%2F1pp2w_qv9",
  mapsEmbed:
    "https://www.google.com/maps?q=SIRI+COLOUR+LAB,+Bugle+Rock+Rd,+Basavanagudi,+Bengaluru&ll=12.9439745,77.5706252&z=17&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=12.9439745,77.5706252",

  /** TODO: confirm exact opening time & weekly off with client. Google shows "closes 9 PM". */
  hours: {
    display: "Mon – Sun · 10:00 AM – 9:00 PM",
    schema: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "10:00",
        closes: "21:00",
      },
    ],
  },

  rating: { value: 4.5, count: 95, source: "Google" },

  /** Add Instagram / YouTube / Facebook URLs here once created — they feed schema `sameAs` too. */
  social: {
    instagram: "",
    youtube: "",
    facebook: "",
  } as Record<string, string>,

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

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.area}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export function whatsappLink(message?: string) {
  const text = message ?? "Hi Siri Colour Lab, I'd like to know more about your services.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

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
