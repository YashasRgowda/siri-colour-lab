/**
 * Service content. Copy rules (keep every card aligned):
 *  - title: 2–3 words
 *  - line: one sentence, ≤ 60 characters
 *  - tag: 1–2 words (card eyebrow, e.g. "Photography · Couples")
 *  - chip: ≤ 16 characters (top-left label on photo cards)
 *  - highlight: [label, value], ≤ 30 characters together ("Up to" + "42×100″")
 *  - deliver: what the customer gets, ≤ 24 characters
 *  - intro: ≤ 2 sentences
 *  - includes: exactly 4 items, title ≤ 3 words, text ≤ 60 characters
 *  - specs: label/value rows
 */
export type ServiceGroup = "Photography" | "Printing" | "Design";

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  group: ServiceGroup;
  title: string;
  line: string;
  tag: string;
  chip: string;
  highlight: [string, string];
  deliver: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Focal point for the wide page banner (CSS object-position) */
  heroPos?: string;
  /** Stock photo for the homepage services carousel (Unsplash licence, see public/images/cards/SOURCES.txt) */
  card: { src: string; alt: string; pos?: string };
  /** Short muted loop filmed in the Siri Colour Lab studio (owner's footage, Aug 2024) */
  video: { src: string; poster: string; label: string };
  includes: { title: string; text: string }[];
  specs: { label: string; value: string }[];
  gallery: { src: string; alt: string; w: number; h: number; caption: string }[];
  faqs: Faq[];
  related: string[];
};

export const services: Service[] = [
  /* ───────────── PHOTOGRAPHY ───────────── */
  {
    slug: "wedding-photography",
    group: "Photography",
    title: "Wedding Photography",
    line: "Traditional, candid and cinematic wedding coverage.",
    tag: "Weddings",
    chip: "Photo + Video",
    highlight: ["Coverage", "Photo · Candid · Film"],
    deliver: "Photo · Film · Album",
    seoTitle: "Wedding Photographers in Basavanagudi, Bangalore",
    seoDescription:
      "Candid, traditional & cinematic wedding photography and videography in Basavanagudi, Bangalore, with albums printed in our own lab. Call for a custom quote.",
    keywords: ["wedding photographers in Basavanagudi", "wedding photography Bangalore", "candid wedding photographer Jayanagar", "wedding videography Bangalore"],
    h1: "Wedding photography & films",
    intro:
      "Every ritual, every relative and every emotion, captured by one team. We then design and print your album in our own lab.",
    image: "/images/wedding-couple-traditional.webp",
    imageAlt: "Kannada bride and groom photographed by Siri Colour Lab, Basavanagudi",
    heroPos: "50% 22%",
    card: { src: "/images/cards/wedding-hd.webp", alt: "Indian bride and groom in wedding attire under warm lights" },
    video: { src: "/video/services/wedding.mp4", poster: "/video/services/wedding.webp", label: "A finished wedding album, page by page" },
    includes: [
      { title: "Traditional coverage", text: "Every ritual and family photo, in proper order." },
      { title: "Candid moments", text: "Unposed laughter, glances and happy tears." },
      { title: "Cinematic films", text: "Wedding films, highlights and Instagram reels." },
      { title: "In-house album", text: "Designed, printed and bound in our own lab." },
    ],
    specs: [
      { label: "Events", value: "Engagement, haldi, mehendi, muhurtha, reception" },
      { label: "Coverage", value: "Photo · Candid · Video · Drone on request" },
      { label: "Packages", value: "Soft copy only, or with a printed album" },
      { label: "Travel", value: "Bangalore and outstation weddings" },
    ],
    gallery: [
      { src: "/images/candid-heart-hands.webp", alt: "Candid wedding couple making a heart with their hands", w: 1800, h: 1216, caption: "candid, after the vows" },
      { src: "/images/candid-mehendi.webp", alt: "Bride's mehendi hands with gold bangles", w: 1600, h: 1348, caption: "mehendi morning" },
      { src: "/images/wedding-bridal-details.webp", alt: "South Indian bridal jewellery detail collage", w: 1800, h: 1350, caption: "bridal details" },
      { src: "/images/album-spread-wedding.webp", alt: "Printed wedding album spread", w: 1920, h: 1080, caption: "printed in our lab" },
      { src: "/images/lab/album-love.webp", alt: "Wedding album spread of a Kannada bride and groom", w: 1600, h: 900, caption: "layflat, love story" },
      { src: "/images/lab/album-bride.webp", alt: "Bride portrait printed in a wedding album", w: 1300, h: 1080, caption: "the bride, in print" },
    ],
    faqs: [
      { q: "How much does wedding photography cost?", a: "Packages are built around your events, days and album choice. WhatsApp us your dates for a quote." },
      { q: "Do you offer candid and traditional together?", a: "Yes. Most couples choose both, and we can add cinematic video." },
      { q: "Do you cover weddings outside Bangalore?", a: "Yes. Travel and stay are planned with you in the quote." },
    ],
    related: ["pre-wedding-shoot", "album-design-printing", "baby-maternity-photography"],
  },
  {
    slug: "pre-wedding-shoot",
    group: "Photography",
    title: "Pre-Wedding Shoots",
    line: "Styled couple shoots and short cinematic films.",
    tag: "Couples",
    chip: "Studio · Outdoor",
    highlight: ["Includes", "cine film + reels"],
    deliver: "Photos · Cine film",
    seoTitle: "Pre-Wedding Shoot & Couple Photography, Bangalore",
    seoDescription:
      "Candid pre-wedding photoshoots and cinematic pre-wedding films in Bangalore by Siri Colour Lab, Basavanagudi. Choose your style, location and look.",
    keywords: ["pre wedding shoot Bangalore", "pre wedding photographers Basavanagudi", "couple photoshoot Bangalore", "pre wedding video Bangalore"],
    h1: "Pre-wedding shoots & couple films",
    intro: "Pick a mood, from moody and backlit to bright and playful. We plan the outfits, location and light around it.",
    image: "/images/couple-backlit.webp",
    imageAlt: "Backlit pre-wedding portrait of an Indian couple",
    heroPos: "50% 38%",
    card: { src: "/images/cards/couple-hd.webp", alt: "Indian couple on a boat at golden hour during a pre-wedding shoot", pos: "55% 50%" },
    video: { src: "/video/services/pre-wedding.mp4", poster: "/video/services/pre-wedding.webp", label: "A couple’s shoot, printed as a layflat album" },
    includes: [
      { title: "Style planning", text: "Theme, outfits and props chosen together." },
      { title: "Location or studio", text: "Outdoor spots around Bangalore, or our studio." },
      { title: "Cine film", text: "A 3–5 minute film plus short social reels." },
      { title: "Retouched images", text: "Graded and retouched, ready to print and post." },
    ],
    specs: [
      { label: "Duration", value: "Half day or full day" },
      { label: "Deliverables", value: "Edited photos · Cine film · Reels" },
      { label: "Add-ons", value: "Welcome standee · Save-the-date video" },
    ],
    gallery: [
      { src: "/images/couple-red-gown.webp", alt: "Couple portrait with bride in a red gown", w: 1800, h: 1436, caption: "studio, red gown" },
      { src: "/images/couple-night.webp", alt: "Night pre-wedding shoot under an umbrella", w: 1600, h: 1600, caption: "rain shoot, at night" },
      { src: "/images/candid-heart-hands.webp", alt: "Couple making a heart sign", w: 1800, h: 1216, caption: "just the two of them" },
      { src: "/images/lab/album-couple-spread.webp", alt: "Couple shoot printed as an album spread", w: 1600, h: 900, caption: "their story, printed" },
    ],
    faqs: [
      { q: "Where do you shoot pre-weddings?", a: "Outdoor locations around Bangalore, or our studio for night and themed concepts." },
      { q: "Can we get a video with the photos?", a: "Yes. A short cinematic film plus reels for Instagram and WhatsApp." },
      { q: "Can you print a standee for the venue?", a: "Yes. We print welcome boards and standees in our own lab." },
    ],
    related: ["wedding-photography", "large-format-printing", "album-design-printing"],
  },
  {
    slug: "baby-maternity-photography",
    group: "Photography",
    title: "Baby & Maternity",
    line: "Maternity, seemantha, newborn and kids' portraits.",
    tag: "Families",
    chip: "Studio · Home",
    highlight: ["Best time", "28–34 weeks"],
    deliver: "Photos · Album",
    seoTitle: "Baby, Maternity & Baby Shower Photography",
    seoDescription:
      "Maternity shoots, baby shower (seemantha) coverage, newborn and kids photography in Basavanagudi, Bangalore. Patient, safe and beautifully printed.",
    keywords: ["maternity photoshoot Bangalore", "baby shower photography Bangalore", "seemantha photography", "newborn photography Basavanagudi"],
    h1: "Maternity, baby & kids photography",
    intro: "Some seasons pass too quickly. We photograph them with patience and turn them into albums your family will keep.",
    image: "/images/maternity.webp",
    imageAlt: "Maternity portrait of an expecting mother in a purple dress",
    heroPos: "50% 22%",
    card: { src: "/images/cards/baby-hd.webp", alt: "Smiling Indian baby portrait" },
    video: { src: "/video/services/baby.mp4", poster: "/video/services/baby.webp", label: "A seemantha album, printed in our lab" },
    includes: [
      { title: "Maternity portraits", text: "Studio or outdoor sessions for you and your partner." },
      { title: "Seemantha coverage", text: "Rituals, family and guests, fully covered." },
      { title: "Newborn sessions", text: "Warm studio, gentle poses, parents always close." },
      { title: "Kids & birthdays", text: "Playful portraits and first-birthday coverage." },
    ],
    specs: [
      { label: "Best time", value: "Maternity: 28–34 weeks · Newborn: first 2 weeks" },
      { label: "Location", value: "Our studio, your home or the venue" },
      { label: "Deliverables", value: "Edited photos · Album · Frames" },
    ],
    gallery: [
      { src: "/images/baby-girl.webp", alt: "Smiling baby girl portrait", w: 1200, h: 1516, caption: "first birthday smiles" },
      { src: "/images/kids-siblings.webp", alt: "Siblings hugging in a studio portrait", w: 1800, h: 1298, caption: "siblings, studio" },
      { src: "/images/spread-congratulations.webp", alt: "Baby shower album spread", w: 2400, h: 800, caption: "baby shower album" },
      { src: "/images/family-newborn.webp", alt: "Parents with their newborn baby", w: 2400, h: 900, caption: "welcome home, little one" },
      { src: "/images/lab/maternity-spread.webp", alt: "Maternity album spread of an expecting couple", w: 1600, h: 900, caption: "seemantha album" },
      { src: "/images/lab/seemantha-spread.webp", alt: "Mother-to-be with her children in a printed album", w: 1600, h: 900, caption: "with the little ones" },
    ],
    faqs: [
      { q: "When is the best time for a maternity shoot?", a: "Between the 28th and 34th week, when you're visibly expecting and still comfortable." },
      { q: "Do you cover seemantha functions?", a: "Yes, at home, in halls or hotels, with a dedicated album." },
      { q: "Is a studio shoot safe for newborns?", a: "Yes. The studio is warm, poses are gentle and parents stay beside us." },
    ],
    related: ["portrait-family-photography", "album-design-printing", "frames-gifts"],
  },
  {
    slug: "portrait-family-photography",
    group: "Photography",
    title: "Portraits & Family",
    line: "Walk-in studio portraits and family photographs.",
    tag: "Walk-in",
    chip: "Walk-in studio",
    highlight: ["Prints from", "PC to 12×36″"],
    deliver: "Portraits · Prints",
    seoTitle: "Photo Studio in Basavanagudi: Portraits & Family",
    seoDescription:
      "Walk-in photo studio in Gandhi Bazaar, Basavanagudi for family photos, portraits, matrimonial and portfolio shoots. Printed in any size while you wait.",
    keywords: ["photo studio in Basavanagudi", "photo studio near Gandhi Bazaar", "family photoshoot Bangalore", "matrimonial photos Bangalore"],
    h1: "Studio portraits & family photos",
    intro: "Gandhi Bazaar's neighbourhood studio since 2013. Come in for a portrait and leave with a print in the size you need.",
    image: "/images/family-portraits.webp",
    imageAlt: "Framed family portraits from Siri Colour Lab studio",
    heroPos: "50% 40%",
    card: { src: "/images/cards/portrait-hd.webp", alt: "Studio portrait of a woman in a silk saree", pos: "50% 40%" },
    video: { src: "/video/services/portraits.mp4", poster: "/video/services/portraits.webp", label: "Family portraits, printed and bound" },
    includes: [
      { title: "Family portraits", text: "Small families to large joint-family groups." },
      { title: "Personal portraits", text: "Profile, LinkedIn and matrimonial photos." },
      { title: "Portfolios", text: "Model, actor and dance portfolios." },
      { title: "Instant prints", text: "Printed and framed while you wait." },
    ],
    specs: [
      { label: "Walk-in", value: "Portraits & profile photos" },
      { label: "By appointment", value: "Family shoots & portfolios" },
      { label: "Print sizes", value: "PC size to 12×36 inches" },
    ],
    gallery: [
      { src: "/images/portrait-sizes.webp", alt: "Portrait printed in sizes from PC to 12x15", w: 2400, h: 900, caption: "pc size to 6×9" },
      { src: "/images/family-newborn.webp", alt: "Family portrait with a newborn", w: 2400, h: 900, caption: "family of three" },
      { src: "/images/lab/family-album.webp", alt: "Family portraits printed in an album", w: 1600, h: 900, caption: "family portraits, bound" },
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "Not for portraits. For family shoots, please call ahead." },
      { q: "Do you shoot matrimonial photos?", a: "Yes, with soft copies and prints." },
    ],
    related: ["photo-printing", "frames-gifts", "album-design-printing"],
  },
  {
    slug: "corporate-institution-photography",
    group: "Photography",
    title: "Schools & Offices",
    line: "Group photos, events, headshots and products.",
    tag: "Schools & offices",
    chip: "Bulk orders",
    highlight: ["Shoot +", "bulk prints"],
    deliver: "Photos · Bulk prints",
    seoTitle: "Corporate, School & Product Photography Bangalore",
    seoDescription:
      "School and college group photos, corporate event coverage, team headshots and product photography in Bangalore, with bulk printing from our own lab.",
    keywords: ["school group photography Bangalore", "corporate event photographer Bangalore", "product photography Basavanagudi", "corporate headshots Bangalore"],
    h1: "Corporate, institution & product photography",
    intro: "We work with schools, colleges and offices across South Bangalore, and deliver bulk prints straight from our lab.",
    image: "/images/lab-colour-grading.webp",
    imageAlt: "Design and editing team at Siri Colour Lab",
    card: { src: "/images/cards/school-hd.webp", alt: "Indian graduates in caps and gowns on graduation day" },
    video: { src: "/video/services/schools.mp4", poster: "/video/services/schools.webp", label: "Bulk prints coming off our press" },
    includes: [
      { title: "Group photos", text: "Class, staff and graduation photos, printed in bulk." },
      { title: "Events", text: "Annual days, conferences and office celebrations." },
      { title: "Headshots", text: "Consistent team photos for websites and ID cards." },
      { title: "Products", text: "Clean catalogue and e-commerce images." },
    ],
    specs: [
      { label: "Clients", value: "Schools · Colleges · Offices · Shops" },
      { label: "Bulk prints", value: "Laminated group photos for every student" },
    ],
    gallery: [
      { src: "/images/lab-noritsu.webp", alt: "Bulk prints from the lab", w: 1920, h: 1080, caption: "bulk prints, our lab" },
      { src: "/images/lab/press-output.webp", alt: "Prints coming off the production press at Siri Colour Lab", w: 1600, h: 900, caption: "hundreds, same day" },
    ],
    faqs: [
      { q: "Can you print group photos for a whole school?", a: "Yes. With our own lab we shoot and print hundreds of copies quickly." },
      { q: "Do you shoot products for online stores?", a: "Yes, on white or styled backgrounds for Amazon, Flipkart and catalogues." },
    ],
    related: ["photo-printing", "portrait-family-photography", "large-format-printing"],
  },

  /* ───────────── PRINTING ───────────── */
  {
    slug: "album-design-printing",
    group: "Printing",
    title: "Albums",
    line: "Layflat, NT and Karizma albums, made in-house.",
    tag: "Speciality",
    chip: "A5 – 12×36″",
    highlight: ["Sizes", "A5 to 12×36″"],
    deliver: "Design · Print · Bind",
    seoTitle: "Wedding Album Design & Printing in Bangalore",
    seoDescription:
      "Wedding album design and printing in Basavanagudi, Bangalore. Layflat, NT and Karizma albums from A5 to 12×36, with leather, 3D and hologram pads.",
    keywords: ["album printing Bangalore", "wedding album design Bangalore", "layflat album printing", "Karizma album Bangalore", "NT album printing"],
    h1: "Album design & printing",
    intro: "Our designers turn hundreds of photos into a story, then we print, laminate and bind it in our own lab.",
    image: "/images/album-showcase.webp",
    imageAlt: "Printed wedding albums at Siri Colour Lab, Basavanagudi",
    heroPos: "50% 30%",
    card: { src: "/images/cards/album-hd.webp", alt: "Hands holding an open printed wedding album" },
    video: { src: "/video/services/album.mp4", poster: "/video/services/album.webp", label: "Flipping through a finished layflat album" },
    includes: [
      { title: "Story-led design", text: "Every spread designed by hand, not by template." },
      { title: "Printed in-house", text: "Print, lamination and binding under one roof." },
      { title: "Premium pads", text: "Leather, 3D, lenticular and hologram covers." },
      { title: "Special sheets", text: "Transparent, velvet, metallic and emboss." },
    ],
    specs: [
      { label: "Album types", value: "Layflat · NT · Karizma · Photo books" },
      { label: "Layflat", value: "A5 to A3" },
      { label: "Sheet sizes", value: "6×16 to 12×36 inches, custom sizes" },
      { label: "Finish", value: "Glossy or silky matte" },
      { label: "Pads", value: "Matte · Leather · Sparkle · 3D · Hologram" },
    ],
    gallery: [
      { src: "/images/spread-moments.webp", alt: "Album spread with circular portrait frames", w: 2400, h: 800, caption: "circles & moments" },
      { src: "/images/album-cover-wedding.webp", alt: "Custom wedding album cover", w: 1920, h: 1080, caption: "custom cover" },
      { src: "/images/spread-special.webp", alt: "Modern geometric album spread", w: 2400, h: 800, caption: "a modern layout" },
      { src: "/images/album-spread-2.webp", alt: "Open album with saree portraits", w: 1920, h: 1080, caption: "saree portraits" },
      { src: "/images/lab/album-wedding-spread.webp", alt: "Wedding ceremony album spread", w: 1600, h: 900, caption: "a wedding layflat" },
      { src: "/images/lab/design-team.webp", alt: "Album designers at work in the Siri Colour Lab studio", w: 1600, h: 900, caption: "designed in-house" },
    ],
    faqs: [
      { q: "Can you print an album if someone else shot my wedding?", a: "Yes. Send us the photos and we'll design and print it." },
      { q: "What is a layflat album?", a: "It opens fully flat, so panoramic photos run across both pages without a gap." },
      { q: "Do you print albums for photographers?", a: "Yes, at trade rates. See our For Photographers page." },
    ],
    related: ["wedding-photography", "photo-printing", "frames-gifts"],
  },
  {
    slug: "photo-printing",
    group: "Printing",
    title: "Photo Printing",
    line: "True-colour lab prints from 4×6 to 12×36.",
    tag: "Lab prints",
    chip: "4×6 – 12×36″",
    highlight: ["Sizes", "4×6 to 12×36″"],
    deliver: "Glossy · Silky matte",
    seoTitle: "Photo Printing & Colour Lab in Basavanagudi",
    seoDescription:
      "Professional photo printing in Basavanagudi on a Noritsu lab, from 4×6 to 12×36 inches. Glossy and silky matte, bulk prints, quick turnaround.",
    keywords: ["photo printing Basavanagudi", "photo lab in Bangalore", "colour lab Basavanagudi", "12x18 photo print Bangalore"],
    h1: "Professional photo printing",
    intro: "Prints are made on our Noritsu QSS-32 lab with calibrated colour. Send them on WhatsApp and collect them from the lab.",
    image: "/images/lab-noritsu.webp",
    imageAlt: "Noritsu minilab printing photographs at Siri Colour Lab",
    heroPos: "50% 25%",
    card: { src: "/images/cards/prints-hd.webp", alt: "Professional photo printer loaded with colour inks" },
    video: { src: "/video/services/printing.mp4", poster: "/video/services/printing.webp", label: "Prints checked by hand as they come off the press" },
    includes: [
      { title: "Lab quality", text: "Accurate, long-lasting colour on photo paper." },
      { title: "Every size", text: "From 4×6 up to 12×36, and custom sizes." },
      { title: "Two finishes", text: "Glossy or silky matte, laminated on request." },
      { title: "Bulk orders", text: "Fast, consistent prints for events and studios." },
    ],
    specs: [
      { label: "Machine", value: "Noritsu QSS-32 series minilab" },
      { label: "Sizes", value: "4×6 · 5×7 · 8×10 · 8×12 · 12×18 · 12×36" },
      { label: "Send files", value: "WhatsApp · Email · Pen drive" },
    ],
    gallery: [
      { src: "/images/lab-minilab.webp", alt: "Album sheets coming off the digital press at Siri Colour Lab", w: 1920, h: 1080, caption: "fresh off the press" },
      { src: "/images/portrait-sizes.webp", alt: "Photo print sizes compared", w: 2400, h: 900, caption: "sizes side by side" },
      { src: "/images/lab/press-operator.webp", alt: "Operator checking fresh prints at the press", w: 1600, h: 900, caption: "checked by hand" },
    ],
    faqs: [
      { q: "Can I send photos on WhatsApp?", a: "Yes. Send photos with size and quantity, and we'll message you when they're ready." },
      { q: "What is the largest print?", a: "12×36 on the minilab, and up to 42×100 inches on our large-format printer." },
    ],
    related: ["large-format-printing", "frames-gifts", "album-design-printing"],
  },
  {
    slug: "large-format-printing",
    group: "Printing",
    title: "Canvas Prints",
    line: "HD prints up to 42×100 inches, including canvas.",
    tag: "Wall art",
    chip: "Up to 42×100″",
    highlight: ["Up to", "42×100 inches"],
    deliver: "Canvas · Standees",
    seoTitle: "Canvas, Large Format & Life-Size Prints Bangalore",
    seoDescription:
      "HD large-format printing in Bangalore up to 42×100 inches on glossy, matte, canvas and LED backlit media. Life-size prints, wedding standees and wall art.",
    keywords: ["canvas print Bangalore", "large format printing Basavanagudi", "life size photo print Bangalore", "wedding standee printing Bangalore"],
    h1: "Canvas, large-format & life-size prints",
    intro: "Turn a favourite photograph into a statement piece. We make wall art, wedding standees and true life-size portraits.",
    image: "/images/lab-large-format.webp",
    imageAlt: "Large-format printer at Siri Colour Lab",
    card: { src: "/images/cards/canvas-hd.webp", alt: "Large canvas print above a fireplace", pos: "30% 50%" },
    video: { src: "/video/services/large-format.mp4", poster: "/video/services/large-format.webp", label: "A big print rolling off our large-format printer" },
    includes: [
      { title: "Up to 42×100″", text: "A4 to A0 and custom sizes, including life-size." },
      { title: "Premium media", text: "Glossy, matte, canvas and LED backlit." },
      { title: "Event prints", text: "Standees, welcome boards and backdrops." },
      { title: "Wall art", text: "Portraits, devotional art and posters." },
    ],
    specs: [
      { label: "Range", value: "16×20 to 42×100 inches" },
      { label: "Popular", value: "20×30 · 24×36 · 30×40 · 40×60" },
      { label: "Media", value: "Glossy · Matte · Canvas · LED backlit · Vinyl" },
    ],
    gallery: [
      { src: "/images/lab/plotter-print.webp", alt: "Large devotional print rolling off the large-format printer", w: 1600, h: 900, caption: "fresh off the plotter" },
      { src: "/images/lab-wall-frames.webp", alt: "Large framed prints in the studio", w: 1920, h: 1080, caption: "framed and ready" },
    ],
    faqs: [
      { q: "Can you make a life-size print?", a: "Yes, up to 42 inches wide and 100 inches long." },
      { q: "Do you frame canvas prints?", a: "Yes. We stretch or frame them so they're ready to hang." },
    ],
    related: ["photo-printing", "frames-gifts", "pre-wedding-shoot"],
  },

  /* ───────────── DESIGN ───────────── */
  {
    slug: "photo-restoration",
    group: "Design",
    title: "Photo Restoration",
    line: "Repair old photos and bring them to colour.",
    tag: "Old photos",
    chip: "B&W to colour",
    highlight: ["Black & white to", "colour"],
    deliver: "Repair · Reprint",
    seoTitle: "Old Photo Restoration & B/W to Colour, Bangalore",
    seoDescription:
      "Restore old, torn or faded family photographs and convert black and white photos to colour at Siri Colour Lab, Basavanagudi. Reprinted and framed.",
    keywords: ["old photo restoration Bangalore", "black and white to colour photo", "photo restoration Basavanagudi", "repair old photos Bangalore"],
    h1: "Old photo restoration & colourisation",
    intro: "We carefully repair cracks, stains and fading, then bring black-and-white portraits to natural colour.",
    image: "/images/restoration.webp",
    imageAlt: "Old photographs before and after restoration",
    card: { src: "/images/cards/old-hd.webp", alt: "Vintage camera with old black-and-white photographs" },
    video: { src: "/video/services/restoration.mp4", poster: "/video/services/restoration.webp", label: "Retouching on a colour-calibrated screen" },
    includes: [
      { title: "Damage repair", text: "Scratches, tears, folds and stains rebuilt." },
      { title: "Colourisation", text: "Natural colour for black-and-white photos." },
      { title: "Reprint", text: "Any size, from wallet to wall portrait." },
      { title: "Framing", text: "Finished in a frame, ready to gift." },
    ],
    specs: [
      { label: "Your original", value: "Scanned carefully and returned unchanged" },
      { label: "Approval", value: "You see the result before we print" },
    ],
    gallery: [
      { src: "/images/lab/retouch-desk.webp", alt: "Retoucher working on a colour-calibrated monitor", w: 1600, h: 900, caption: "calibrated screens" },
    ],
    faqs: [
      { q: "Will my original be safe?", a: "Yes. We scan it and return it exactly as it came." },
      { q: "Can you fix a badly torn photo?", a: "Usually, yes. WhatsApp us a picture of it first and we'll advise." },
    ],
    related: ["frames-gifts", "photo-printing", "portrait-family-photography"],
  },
  {
    slug: "frames-gifts",
    group: "Design",
    title: "Frames & Gifts",
    line: "Frames, acrylics, collages, mugs and T-shirts.",
    tag: "Gifting",
    chip: "Mugs · Tees",
    highlight: ["Designed", "in-house"],
    deliver: "Frames · Gifts",
    seoTitle: "Photo Frames, Acrylics & Gifts in Basavanagudi",
    seoDescription:
      "Custom photo frames, acrylic prints, collage designs, photo mugs and T-shirt printing in Basavanagudi, Bangalore. Personalised gifts, designed in-house.",
    keywords: ["photo frames Basavanagudi", "acrylic photo print Bangalore", "photo mug printing Basavanagudi", "t-shirt printing Basavanagudi"],
    h1: "Frames, collages & personalised gifts",
    intro: "Gifts that mean something. Each one is designed by our team and printed in our lab.",
    image: "/images/collage-designs.webp",
    imageAlt: "Custom photo collage designs",
    card: { src: "/images/cards/frames-hd.webp", alt: "Wall of framed family portraits" },
    video: { src: "/video/services/frames.mp4", poster: "/video/services/frames.webp", label: "Our frame wall at the Gandhi Bazaar studio" },
    includes: [
      { title: "Photo frames", text: "Classic, modern and designer frames." },
      { title: "Acrylic prints", text: "Glass-like acrylic with a premium finish." },
      { title: "Collages", text: "Heart, name and custom-shape designs." },
      { title: "Mugs & T-shirts", text: "Personalised for birthdays, teams and events." },
    ],
    specs: [
      { label: "Design", value: "Shared for your approval before printing" },
      { label: "Bulk orders", value: "Welcome for events and teams" },
    ],
    gallery: [
      { src: "/images/lab-wall-frames.webp", alt: "Photo frames on display", w: 1920, h: 1080, caption: "our frame wall" },
      { src: "/images/lab/led-frame.webp", alt: "Backlit LED photo frame on the studio wall", w: 1600, h: 900, caption: "backlit led frame" },
    ],
    faqs: [
      { q: "Can you make a collage from many photos?", a: "Yes. Send the photos and a shape or theme, and we'll design it." },
      { q: "Do you print mugs and T-shirts?", a: "Yes, single pieces or bulk orders." },
    ],
    related: ["photo-printing", "large-format-printing", "photo-restoration"],
  },
];

export const serviceGroups: { name: ServiceGroup; line: string }[] = [
  { name: "Photography", line: "Weddings, families and walk-in studio photos." },
  { name: "Printing", line: "Albums, lab prints and large-format canvas." },
  { name: "Design", line: "Restoration, frames and personalised gifts." },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
