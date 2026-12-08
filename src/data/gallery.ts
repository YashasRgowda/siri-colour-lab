export type Photo = { src: string; alt: string; w: number; h: number; blur?: string };

export type GalleryCategory = {
  slug: string;
  name: string;
  description: string;
  photos: Photo[];
};

/**
 * Portfolio categories. To add photos: export them as .webp into /public/images
 * (max ~2000px wide) and add an entry below with the real width & height.
 * Pre-wedding couples: add one category per couple (3–4 couples, 25–30 best photos each)
 * once the client shares the full shoots.
 */
export const gallery: GalleryCategory[] = [
  {
    slug: "weddings",
    name: "Weddings",
    description: "Traditional and candid coverage of South Indian weddings.",
    photos: [
      { src: "/images/wedding-couple-traditional.webp", alt: "Kannada bride and groom in traditional wedding attire", w: 1600, h: 1237 },
      { src: "/images/candid-heart-hands.webp", alt: "Candid moment of a couple making a heart with their hands", w: 1800, h: 1216 },
      { src: "/images/candid-mehendi.webp", alt: "Bride's mehendi hands with gold bangles", w: 1600, h: 1348 },
      { src: "/images/wedding-bridal-details.webp", alt: "Bridal jewellery detail collage", w: 1800, h: 1350 },
      { src: "/images/candid-collage.webp", alt: "Candid wedding photo collage", w: 2400, h: 900 },
      { src: "/images/lab/album-love.webp", alt: "Kannada bride and groom in a printed wedding album", w: 1600, h: 900 },
      { src: "/images/lab/album-bride.webp", alt: "Bride portrait printed in a wedding album", w: 1300, h: 1080 },
    ],
  },
  {
    slug: "pre-wedding",
    name: "Pre-wedding",
    description: "Couple portraits and themed pre-wedding shoots.",
    photos: [
      { src: "/images/couple-backlit.webp", alt: "Backlit romantic couple portrait", w: 1600, h: 1611 },
      { src: "/images/couple-red-gown.webp", alt: "Couple portrait with bride in a red gown", w: 1800, h: 1436 },
      { src: "/images/couple-night.webp", alt: "Night pre-wedding shoot with an umbrella", w: 1600, h: 1600 },
      { src: "/images/lab/album-couple-spread.webp", alt: "Couple shoot printed as a layflat album", w: 1600, h: 900 },
    ],
  },
  {
    slug: "baby-maternity",
    name: "Baby & maternity",
    description: "Maternity, baby shower, newborn and kids.",
    photos: [
      { src: "/images/maternity.webp", alt: "Maternity portrait in a purple dress", w: 1200, h: 1200 },
      { src: "/images/baby-girl.webp", alt: "Smiling baby girl portrait", w: 1200, h: 1516 },
      { src: "/images/kids-siblings.webp", alt: "Siblings hugging in the studio", w: 1800, h: 1298 },
      { src: "/images/family-newborn.webp", alt: "Parents with their newborn", w: 2400, h: 900 },
      { src: "/images/baby-collage.webp", alt: "Baby portrait collage", w: 2000, h: 1154 },
      { src: "/images/lab/maternity-spread.webp", alt: "Seemantha album spread of an expecting couple", w: 1600, h: 900 },
      { src: "/images/lab/seemantha-spread.webp", alt: "Mother-to-be with her children in a printed album", w: 1600, h: 900 },
    ],
  },
  {
    slug: "albums",
    name: "Album designs",
    description: "Spreads designed and printed in our lab.",
    photos: [
      { src: "/images/spread-congratulations.webp", alt: "Baby shower album spread", w: 2400, h: 800 },
      { src: "/images/spread-moments.webp", alt: "Album spread with circular frames", w: 2400, h: 800 },
      { src: "/images/spread-special.webp", alt: "Modern geometric album spread", w: 2400, h: 800 },
      { src: "/images/spread-family.webp", alt: "Family portraits album spread", w: 2400, h: 800 },
      { src: "/images/spread-portrait.webp", alt: "Portrait album spread with baby motifs", w: 2400, h: 800 },
      { src: "/images/spread-mono.webp", alt: "Monochrome and colour album spread", w: 2400, h: 800 },
      { src: "/images/spread-baby-shower-cover.webp", alt: "Baby shower album opening page", w: 1800, h: 1200 },
      { src: "/images/spread-closing.webp", alt: "Album closing page design", w: 1800, h: 1200 },
      { src: "/images/lab/album-wedding-spread.webp", alt: "Printed wedding ceremony album spread", w: 1600, h: 900 },
      { src: "/images/lab/family-album.webp", alt: "Family portraits printed in an album", w: 1600, h: 900 },
    ],
  },
  {
    slug: "studio",
    name: "Studio & lab",
    description: "Portraits, restoration, frames and the lab where it's all printed.",
    photos: [
      { src: "/images/family-portraits.webp", alt: "Framed family portraits", w: 2400, h: 900 },
      { src: "/images/portrait-sizes.webp", alt: "Portrait prints in multiple sizes", w: 2400, h: 900 },
      { src: "/images/restoration.webp", alt: "Old photo restoration before and after", w: 2000, h: 1333 },
      { src: "/images/collage-designs.webp", alt: "Custom-shaped photo collages", w: 2400, h: 1108 },
      { src: "/images/lab/plotter-print.webp", alt: "Large print rolling off the large-format printer", w: 1600, h: 900 },
      { src: "/images/lab/press-operator.webp", alt: "Fresh prints checked by hand at the press", w: 1600, h: 900 },
      { src: "/images/lab/retouch-desk.webp", alt: "Retouching on a colour-calibrated monitor", w: 1600, h: 900 },
      { src: "/images/lab/led-frame.webp", alt: "Backlit LED photo frame on the studio wall", w: 1600, h: 900 },
    ],
  },
];
