"use client";

import { Leaf, Gem, Home, Clock, CalendarCheck, Sparkles } from "lucide-react";
import Reveal from "../Reveal";

const ITEMS = [
  {
    Icon: Leaf,
    title: "100% Safe Products",
    desc: "We use dermatologist-approved, branded products only.",
    span: "md:col-span-2 md:row-span-2",
    big: true,
  },
  { Icon: Gem, title: "Experienced Beauticians", desc: "10+ years of expertise in beauty artistry.", span: "" },
  { Icon: Home, title: "Home Service Available", desc: "Premium service without stepping out.", span: "" },
  { Icon: Clock, title: "Flexible Timings", desc: "Open 7 days, 9 AM – 8 PM.", span: "" },
  { Icon: CalendarCheck, title: "Easy Booking", desc: "Book online in under 60 seconds.", span: "" },
  {
    Icon: Sparkles,
    title: "Hygiene First",
    desc: "Sterilized tools, fresh towels, clean station — always.",
    span: "md:col-span-2",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative py-20 md:py-28 bg-soft-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              Why Manasi
            </span>
            <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
              Six Reasons <em className="font-vibes text-rose not-italic">Women Trust Us</em>
            </h2>
            <p className="mt-4 text-ink-500">
              It's the little things — the warm tea, the sterilised tools, the unhurried
              consultation — that make every visit feel like home.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[minmax(180px,auto)]">
          {ITEMS.map(({ Icon, title, desc, span, big }, i) => (
            <Reveal key={title} delay={i * 70} className={span}>
              <div
                className={`group h-full rounded-brand-lg p-6 md:p-7 border border-rose-100 transition-all hover:shadow-card hover:-translate-y-1 ${
                  big
                    ? "bg-plum text-cream"
                    : "bg-white text-ink-900"
                }`}
              >
                <div
                  className={`h-12 w-12 rounded-full inline-flex items-center justify-center mb-4 ${
                    big ? "bg-rose/20 text-rose-200" : "bg-rose-50 text-plum"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className={`font-playfair text-lg md:text-xl font-semibold ${big ? "text-cream" : "text-plum"}`}>
                  {title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${big ? "text-cream-200/85" : "text-ink-500"}`}>
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
