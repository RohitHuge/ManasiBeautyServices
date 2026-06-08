export type Service = {
  id: string;
  name: string;
  description: string;
  items: string[];
  highlight?: string;
  price?: string;
};

export const SERVICES: { id: string; label: string; tagline: string; items: string[]; extras?: Service[] }[] = [
  {
    id: "bridal",
    label: "Bridal Packages",
    tagline: "From mehendi to mandap — we craft your dream bridal look.",
    items: [],
    extras: [
      {
        id: "classic-bridal",
        name: "Classic Bridal",
        description: "Foundation makeup + hair styling + draping assistance.",
        items: ["HD foundation makeup", "Hairstyle (any look)", "Saree/dupatta draping", "Long-lasting setting"],
        price: "₹15,000 onwards",
      },
      {
        id: "premium-bridal",
        name: "Premium Bridal",
        description: "HD makeup + hair + pre-bridal skin prep session included.",
        items: ["HD camera-ready makeup", "Premium hairstyling", "1 pre-bridal facial", "Trial session", "Draping"],
        price: "₹25,000 onwards",
        highlight: "Most Popular",
      },
      {
        id: "royal-bridal",
        name: "Royal Bridal",
        description: "Airbrush makeup + hair + mehendi + full pre-bridal package (3 sessions).",
        items: ["Airbrush flawless finish", "Custom bridal hairstyle", "Bridal mehendi (full hands)", "3 pre-bridal sessions", "Engagement look"],
        price: "₹45,000 onwards",
        highlight: "Best Value",
      },
    ],
  },
  {
    id: "hair",
    label: "Hair Services",
    tagline: "Cut, color, straighten, or curl — your hair, your rules.",
    items: [
      "Haircut & Styling — Precision cuts for all hair types",
      "Hair Color — Global, highlights, balayage, ombre",
      "Hair Straightening — Rebonding, keratin, smoothening",
      "Hair Spa — Deep conditioning, oil massage, masks",
      "Blow Dry & Setting — Occasion blowouts and curl sets",
      "Hair Extensions — Clip-in and tape-in extensions",
    ],
  },
  {
    id: "skin",
    label: "Skin & Facial Care",
    tagline: "Glow treatments tailored to your skin type.",
    items: [
      "Basic Cleanup — Exfoliation + toning for everyday glow",
      "Gold Facial — Brightening, anti-aging, luxe finish",
      "O3+ Facial — Dermatologically tested, for sensitive skin",
      "De-Tan Treatment — Remove sun tan, restore natural tone",
      "Anti-Acne Treatment — Targeted care for acne-prone skin",
      "Bleach — Face/neck/arms bleach for instant glow",
      "Whitening Facial — Vitamin C-based brightening treatment",
    ],
  },
  {
    id: "makeup",
    label: "Makeup Services",
    tagline: "Occasion makeup that lasts all day.",
    items: [
      "Party Makeup — Birthdays, functions, dinners",
      "Engagement Makeup — Soft glam for ring ceremonies",
      "Reception Makeup — Bold, long-lasting night look",
      "Saree Draping — Elegant draping styles",
      "HD Makeup — Camera-ready, smudge-proof",
      "Airbrush Makeup — Flawless finish for all occasions",
    ],
  },
  {
    id: "nails",
    label: "Nail Care",
    tagline: "Pretty hands, pretty feet — your style, our craft.",
    items: [
      "Manicure — Basic, Spa, Gel",
      "Pedicure — Basic, Spa, Gel, Chocolate/Aroma",
      "Nail Extensions — Acrylic & gel extensions",
      "Nail Art — Simple, detailed, 3D designs",
      "Nail Repair — Quick fixes & reshaping",
    ],
  },
  {
    id: "body",
    label: "Body & Wellness",
    tagline: "Relax, restore, and rejuvenate with our wellness rituals.",
    items: [
      "Body Massage — Swedish, Deep Tissue, Aromatherapy",
      "Back & Shoulder Massage — Tension release",
      "Head Massage — Oil champi for stress relief",
      "De-Stress Package — Full body indulgence",
      "Foot Reflexology — Pressure point healing",
    ],
  },
  {
    id: "wax",
    label: "Waxing & Threading",
    tagline: "Smooth, clean, and precise — done with care.",
    items: [
      "Full Body Waxing — Rica / Chocolate / Honey wax",
      "Eyebrow Threading & Shaping",
      "Upper Lip, Chin threading",
      "Forehead shaping",
      "Full Face Threading",
    ],
  },
  {
    id: "mehendi",
    label: "Mehendi (Henna)",
    tagline: "Intricate henna art for every occasion.",
    items: [
      "Bridal Mehendi — Full hands + feet",
      "Party Mehendi — Single hand",
      "Simple Mehendi",
      "Arabic Design",
      "Indo-Arabic Design",
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Priya S.",
    role: "Bride",
    quote: "Manasi did my bridal makeup and I looked absolutely stunning. Every guest asked who did my makeup!",
    rating: 5,
    service: "Royal Bridal Package",
  },
  {
    name: "Ritu M.",
    role: "Regular Client",
    quote: "Best facial I've ever had. My skin was literally glowing for a week!",
    rating: 5,
    service: "Gold Facial",
  },
  {
    name: "Anjali K.",
    role: "Working Professional",
    quote: "Home service was so convenient and professional. Loved the whole experience.",
    rating: 5,
    service: "Home Hair Spa",
  },
  {
    name: "Sneha P.",
    role: "College Student",
    quote: "The nail art was gorgeous — exactly what I wanted from my reference photo.",
    rating: 5,
    service: "Custom Nail Art",
  },
  {
    name: "Kavita R.",
    role: "Mother of Bride",
    quote: "Got makeup done for my daughter's wedding. Subtle, elegant, and lasted the whole day.",
    rating: 5,
    service: "Engagement Makeup",
  },
  {
    name: "Deepa J.",
    role: "Bride",
    quote: "The pre-bridal package was a lifesaver. My skin felt brand new on the wedding day.",
    rating: 5,
    service: "Pre-Bridal Package",
  },
];

export const GALLERY = [
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80", tag: "Bridal", h: 1.3 },
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80", tag: "Facial", h: 1 },
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80", tag: "Nails", h: 1.2 },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80", tag: "Hair", h: 1 },
  { src: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=800&q=80", tag: "Makeup", h: 1.3 },
  { src: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80", tag: "Mehendi", h: 1 },
  { src: "https://images.unsplash.com/photo-1571646034647-52e6ea84b28c?w=800&q=80", tag: "Bridal", h: 1.2 },
  { src: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=800&q=80", tag: "Facial", h: 1 },
  { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80", tag: "Nails", h: 1.1 },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80", tag: "Hair", h: 1.3 },
  { src: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=800&q=80", tag: "Makeup", h: 1 },
  { src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80", tag: "Mehendi", h: 1.2 },
];

export const BLOG_POSTS = [
  {
    slug: "bridal-makeup-tips-2025",
    title: "10 Bridal Makeup Tips for a Long-Lasting Look on Your Big Day",
    category: "Bridal Tips",
    readTime: "6 min read",
    excerpt: "From primer to setting spray — the pro secrets that keep bridal makeup flawless from pheras to photos.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80",
  },
  {
    slug: "facial-skin-type-guide",
    title: "Which Facial is Right for Your Skin Type? A Complete Guide",
    category: "Skin Care",
    readTime: "5 min read",
    excerpt: "Oily, dry, combination or sensitive — match the perfect facial to your skin and unlock the glow.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80",
  },
  {
    slug: "hair-care-after-coloring",
    title: "Hair Care After Coloring: Do's and Don'ts",
    category: "Hair Care",
    readTime: "4 min read",
    excerpt: "Keep your salon-fresh color vibrant for weeks with these simple, expert-backed habits.",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=900&q=80",
  },
  {
    slug: "mehendi-designs-2025",
    title: "Trending Mehendi Designs for 2025 Weddings",
    category: "Bridal Tips",
    readTime: "4 min read",
    excerpt: "From minimalist mandalas to full-hand storytelling — the henna trends every bride is bookmarking.",
    image: "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=900&q=80",
  },
  {
    slug: "nail-art-last-longer",
    title: "How to Make Your Nail Art Last Longer",
    category: "Nail Trends",
    readTime: "3 min read",
    excerpt: "Five pro tips that take your manicure from chipping in days to flawless for weeks.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80",
  },
  {
    slug: "pre-bridal-skincare",
    title: "Pre-Bridal Skincare Routine: Start 3 Months Before the Wedding",
    category: "Skin Care",
    readTime: "7 min read",
    excerpt: "A weekly timeline to radiant bridal skin — without last-minute panic treatments.",
    image: "https://images.unsplash.com/photo-1571646034647-52e6ea84b28c?w=900&q=80",
  },
  {
    slug: "hairstyles-round-faces",
    title: "Best Hairstyles for Round Faces",
    category: "Hair Care",
    readTime: "4 min read",
    excerpt: "Layers, lengths, and lifts that flatter your features beautifully.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80",
  },
  {
    slug: "natural-glowing-skin",
    title: "5 Natural Home Remedies for Glowing Skin",
    category: "DIY Home Remedies",
    readTime: "4 min read",
    excerpt: "Kitchen-cabinet ingredients that genuinely brighten, smooth, and refresh tired skin.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=80",
  },
];

export const FAQS = [
  {
    q: "Do you provide home service?",
    a: "Yes! We offer professional home beauty services across Pune. Just book online or WhatsApp us — we bring the parlour to your door.",
  },
  {
    q: "What products do you use?",
    a: "We use only branded, dermatologist-approved products — Lakme, Lotus, O3+, VLCC, and more. Quality and safety, always.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the Book Now page, call us, or WhatsApp us directly. Booking takes less than 2 minutes.",
  },
  {
    q: "Is advance payment required?",
    a: "No advance payment for parlour visits. Home service may require a small token amount — refundable against the bill.",
  },
  {
    q: "How long does bridal makeup take?",
    a: "Typically 2–4 hours depending on the package. We always recommend a trial session before the big day.",
  },
  {
    q: "Do you do makeup for men?",
    a: "We primarily serve women, but grooming services for men can be arranged on request — just ask.",
  },
  {
    q: "What's your cancellation policy?",
    a: "Cancellations 24 hours in advance are free. Late cancellations or no-shows may incur a small fee.",
  },
  {
    q: "Do you offer packages or memberships?",
    a: "Yes! We offer seasonal packages and loyalty discounts for regular clients. Ask us about current offers.",
  },
];
