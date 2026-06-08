"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Scissors, Smile, Brush, Hand, Home, ArrowRight } from "lucide-react";
import Reveal from "../Reveal";

const CARDS = [
  { Icon: Sparkles, title: "Bridal Packages", desc: "Complete bridal look from head to toe", accent: "from-rose-100 to-blush-100" },
  { Icon: Scissors, title: "Hair Services", desc: "Cut, color, straighten, or curl — your hair, your rules", accent: "from-blush-100 to-rose-50" },
  { Icon: Smile, title: "Skin & Facials", desc: "Glow treatments tailored to your skin type", accent: "from-rose-50 to-cream-200" },
  { Icon: Brush, title: "Makeup", desc: "Occasion makeup that lasts all day", accent: "from-cream-200 to-blush-100" },
  { Icon: Hand, title: "Nail Care", desc: "Gel, acrylic, nail art — pretty hands, pretty feet", accent: "from-blush-100 to-rose-100" },
  { Icon: Home, title: "Home Service", desc: "Certified beauty at your doorstep", accent: "from-rose-100 to-cream-200" },
];

export default function ServicesSnapshot() {
  return (
    <section className="relative py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              Our Menu
            </span>
            <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
              Beauty Services, <em className="font-vibes text-rose not-italic">Crafted</em> With Care
            </h2>
            <p className="mt-4 text-ink-500 leading-relaxed">
              From everyday glow-ups to once-in-a-lifetime bridal transformations — every
              service is delivered with the warmth and precision you'd expect from family.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16 flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {CARDS.map(({ Icon, title, desc, accent }, i) => (
            <Reveal key={title} delay={i * 80}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="group min-w-[280px] sm:min-w-0 h-full"
              >
                <Link
                  href="/services"
                  className="block h-full bg-white rounded-brand-lg p-6 md:p-7 shadow-soft hover:shadow-card border border-rose-100 transition-shadow"
                >
                  <div className={`h-14 w-14 rounded-brand bg-gradient-to-br ${accent} inline-flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-plum" />
                  </div>
                  <h3 className="font-playfair text-xl md:text-2xl text-plum font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed">{desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-rose text-sm font-medium">
                    View More
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
