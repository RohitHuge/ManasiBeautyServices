const ITEMS = [
  "Bridal Makeup",
  "Hair Coloring",
  "Facials",
  "Nail Art",
  "Mehendi",
  "Body Massage",
  "Waxing",
  "Threading",
  "Party Makeup",
  "Skin Care",
  "Hair Spa",
  "Pre-Bridal",
];

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <section
      aria-label="Service highlights"
      className="relative py-5 md:py-6 bg-plum text-cream overflow-hidden border-y border-plum-600/30"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 text-sm md:text-base font-medium tracking-wide"
          >
            <span className="font-vibes text-blush text-2xl md:text-3xl">✦</span>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
