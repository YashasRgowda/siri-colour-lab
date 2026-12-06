/**
 * Blog — initial SEO setup. Each post targets one clear local search intent
 * and links to the matching service page. Add new posts at the top of the array.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: "Guides" | "Weddings" | "Printing" | "Family";
  date: string; // ISO
  readMins: number;
  image: string;
  imageAlt: string;
  keywords: string[];
  service: string; // related service slug
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "pre-wedding-shoot-locations-bangalore",
    title: "Pre-wedding shoot locations in and around Bangalore",
    seoTitle: "Best Pre-Wedding Shoot Locations in & Around Bangalore",
    description: "Hills, lakes, palaces and coffee estates: a short guide to pre-wedding locations near Bangalore and how to plan the day.",
    category: "Weddings",
    date: "2026-11-12",
    readMins: 5,
    image: "/images/couple-backlit.webp",
    imageAlt: "Pre-wedding couple portrait in golden light",
    keywords: ["pre wedding shoot locations Bangalore", "pre wedding shoot Bangalore", "couple photoshoot places Bangalore"],
    service: "pre-wedding-shoot",
    body: [
      { type: "p", text: "The right location sets the mood of your pre-wedding shoot. Here are the kinds of places couples in Bangalore love, and what each one is best for." },
      { type: "h2", text: "Within the city" },
      {
        type: "list",
        items: [
          "Heritage buildings and old bungalows for a classic, elegant look.",
          "Lakesides at sunrise for soft, golden light.",
          "Our studio, for night, rain or themed concepts in any weather.",
        ],
      },
      { type: "h2", text: "A short drive away" },
      {
        type: "list",
        items: [
          "Nandi Hills: sunrise above the clouds, best on winter mornings.",
          "Ramanagara and Savandurga: rocky hills for dramatic wide frames.",
          "Mysuru: palaces and heritage streets for a royal feel.",
          "Coorg and Chikkamagaluru: coffee estates, mist and greenery.",
        ],
      },
      { type: "note", text: "Many public places and monuments need a permit for professional shoots. We'll help you check before the day." },
      { type: "h2", text: "Planning tips" },
      {
        type: "list",
        items: [
          "Shoot in the first two hours after sunrise or the last hour before sunset.",
          "Plan two outfits: one traditional and one modern.",
          "Keep weekdays in mind, when locations are far less crowded.",
          "Add a short cine film. It's perfect for your wedding-day screen.",
        ],
      },
    ],
  },
  {
    slug: "layflat-vs-karizma-vs-nt-album",
    title: "Layflat, Karizma or NT: which wedding album should you choose?",
    seoTitle: "Layflat vs Karizma vs NT Album: Which Wedding Album to Choose",
    description: "A clear comparison of the three most popular wedding album types in India: how they look, how they last and who each one suits.",
    category: "Printing",
    date: "2026-11-05",
    readMins: 4,
    image: "/images/album-showcase.webp",
    imageAlt: "Wedding albums printed at Siri Colour Lab",
    keywords: ["layflat album", "Karizma album", "NT album", "wedding album types", "album printing Bangalore"],
    service: "album-design-printing",
    body: [
      { type: "p", text: "Your wedding album is the one thing from the day you'll hold for decades. Here's how the three most popular types compare." },
      {
        type: "table",
        head: ["Album", "Best for"],
        rows: [
          ["Layflat", "Premium look; panoramas run across both pages without a gap"],
          ["Karizma", "Traditional thick pages, great value, very durable"],
          ["NT album", "Large 12×30 / 12×36 sheets in glossy or silky matte"],
        ],
      },
      { type: "h2", text: "Layflat albums" },
      { type: "p", text: "Pages open completely flat, so a group photo or a wide mandap shot can run across the whole spread. They're available from A5 to A3 and feel like a fine art book." },
      { type: "h2", text: "Karizma albums" },
      { type: "p", text: "The classic Indian wedding album, with thick, sturdy pages and rich colour. Ideal if you want lots of photos and a traditional feel." },
      { type: "h2", text: "NT albums" },
      { type: "p", text: "Popular with photographers for big sizes like 12×30 and 12×36, in glossy or silky matte. Paired with a leather or 3D pad, they look very premium." },
      { type: "h2", text: "Finishing touches" },
      { type: "list", items: ["Pads: matte, leather, sparkle, 3D, lenticular or hologram.", "Special sheets: transparent, velvet, metallic or embossed.", "A matching carry bag for gifting."] },
    ],
  },
  {
    slug: "photo-print-size-guide",
    title: "Which photo print size is right for your wall?",
    seoTitle: "Photo Print Size Guide: Choosing the Right Size for Your Wall",
    description: "From 4×6 desk prints to 40×60 canvas: how to choose the right print size for every wall and room.",
    category: "Printing",
    date: "2026-10-28",
    readMins: 3,
    image: "/images/portrait-sizes.webp",
    imageAlt: "The same portrait printed in different sizes",
    keywords: ["photo print sizes", "canvas size for living room", "photo printing Basavanagudi"],
    service: "photo-printing",
    body: [
      { type: "p", text: "A print that's too small gets lost on a wall, and one that's too big overwhelms a room. Use this as a starting point." },
      {
        type: "table",
        head: ["Where", "Suggested size"],
        rows: [
          ["Desk or shelf", "4×6, 5×7 or 6×8 in"],
          ["Bedside or study", "8×10 or 8×12 in"],
          ["Hallway", "12×18 in, or a set of three"],
          ["Above a sofa", "24×36 or 30×40 in canvas"],
          ["Feature wall", "40×60 in, or life-size"],
        ],
      },
      { type: "h2", text: "A simple rule" },
      { type: "p", text: "Above furniture, aim for artwork about two-thirds the width of the furniture below it." },
      { type: "h2", text: "Glossy or matte?" },
      { type: "p", text: "Glossy gives punchy colour. Silky matte reduces glare and suits framed prints and rooms with lots of light." },
    ],
  },
  {
    slug: "old-photo-restoration-what-is-possible",
    title: "Old photo restoration: what's possible and how it works",
    seoTitle: "Old Photo Restoration in Bangalore: What's Possible",
    description: "Torn, faded or black-and-white family photos can often be repaired and colourised. Here's what to expect and how to bring yours in.",
    category: "Family",
    date: "2026-10-20",
    readMins: 3,
    image: "/images/restoration.webp",
    imageAlt: "Old family photos before and after restoration",
    keywords: ["old photo restoration Bangalore", "black and white to colour photo", "repair old photos"],
    service: "photo-restoration",
    body: [
      { type: "p", text: "That one photo of your grandparents may be the only one your family has. Restoration can bring it back for everyone to keep." },
      { type: "h2", text: "What can be fixed" },
      { type: "list", items: ["Fading and colour shifts", "Scratches, cracks and folds", "Stains and water marks", "Missing corners and small tears", "Black and white to natural colour"] },
      { type: "h2", text: "How it works" },
      { type: "list", items: ["Bring the original, or WhatsApp us a picture of it first.", "We scan it at high resolution and return the original untouched.", "Our retoucher repairs it, and you approve the result.", "We reprint it in any size, framed if you like."] },
      { type: "note", text: "Very badly damaged faces are the hardest to rebuild. We'll always tell you honestly what's possible before starting." },
    ],
  },
  {
    slug: "maternity-photoshoot-guide",
    title: "Maternity photoshoot guide: when, what to wear, what to expect",
    seoTitle: "Maternity Photoshoot Guide: Timing, Outfits & Tips (Bangalore)",
    description: "The best week for a maternity shoot, outfit ideas, and how to keep the session comfortable and relaxed.",
    category: "Family",
    date: "2026-10-12",
    readMins: 3,
    image: "/images/maternity.webp",
    imageAlt: "Maternity portrait of an expecting mother",
    keywords: ["maternity photoshoot Bangalore", "maternity shoot ideas", "baby shower photography Bangalore"],
    service: "baby-maternity-photography",
    body: [
      { type: "h2", text: "When to book" },
      { type: "p", text: "Most mothers prefer the 28th to 34th week. You're visibly expecting and usually still comfortable moving around." },
      { type: "h2", text: "What to wear" },
      { type: "list", items: ["A fitted gown or dress that shows the bump", "A silk saree for a traditional look", "Solid colours rather than busy prints", "Coordinated, not matching, outfits for your partner"] },
      { type: "h2", text: "Keeping it comfortable" },
      { type: "list", items: ["Morning sessions, before you get tired", "Short breaks between setups", "Water and snacks on hand", "Our studio stays cool and private"] },
      { type: "p", text: "Many families pair the maternity shoot with seemantha coverage and a single album that tells the whole story." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
