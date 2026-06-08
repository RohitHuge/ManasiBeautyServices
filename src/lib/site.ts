export const SITE = {
  name: "Manasi Beauty Services",
  short: "Manasi Beauty",
  tagline: "Where Every Woman Deserves to Glow",
  subtagline: "Beauty Crafted With Care, Right at Your Doorstep",
  description:
    "Expert beauty services at our parlour or your doorstep in Pune — bridal makeup, hair, skin, nails, mehendi, and more. Trusted by 500+ happy clients.",
  url: "https://manasibeautyservices.in",
  city: "Pune",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@manasibeautyservices.in",
  address: "Shop 12, Rosewood Plaza, Baner Road, Pune, Maharashtra 411045",
  hours: "Mon – Sun · 9:00 AM – 8:00 PM",
  social: {
    instagram: "https://instagram.com/manasibeutyservices",
    facebook: "https://facebook.com/manasibeutyservices",
    youtube: "https://youtube.com/@manasibeutyservices",
    pinterest: "https://pinterest.com/manasibeutyservices",
  },
  rating: { value: 4.9, count: 312 },
  founded: 2014,
  waMessage:
    "Hi Manasi, I'd like to book a beauty service appointment. Could you share the available slots?",
} as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const BOTTOM_NAV = [
  { label: "Home", href: "/", icon: "Home" },
  { label: "Services", href: "/services", icon: "Sparkles" },
  { label: "Gallery", href: "/gallery", icon: "Image" },
  { label: "Book", href: "/book", icon: "CalendarCheck" },
  { label: "Contact", href: "/contact", icon: "Phone" },
] as const;
