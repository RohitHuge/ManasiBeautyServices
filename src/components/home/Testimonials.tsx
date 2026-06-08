"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/content";
import Reveal from "../Reveal";

const COLORS = ["#F4B8C1", "#C9956C", "#E8C19B", "#68265C", "#F4DCC2", "#8E4A82"];

export default function Testimonials() {
  return (
    <section className="relative py-20 md:py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              Glowing Words
            </span>
            <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
              What Our <em className="font-vibes text-rose not-italic">Clients Say</em>
            </h2>
            <div className="mt-5 flex items-center justify-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-rose text-rose" />
              ))}
              <span className="ml-2 text-sm text-ink-500">4.9 / 5 · 312 reviews</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {TESTIMONIALS.slice(0, 4).map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <motion.figure
                whileHover={{ y: -4 }}
                className="group relative h-full bg-white rounded-brand-lg p-7 md:p-8 shadow-soft border border-rose-100 hover:shadow-card transition-shadow"
              >
                <Quote className="absolute top-5 right-5 h-10 w-10 text-blush-100 group-hover:text-blush-200 transition-colors" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-rose text-rose" />
                  ))}
                </div>
                <blockquote className="mt-4 font-playfair text-lg md:text-xl text-plum leading-relaxed">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span
                    className="h-11 w-11 rounded-full inline-flex items-center justify-center text-white font-medium font-playfair"
                    style={{ background: COLORS[i % COLORS.length] }}
                  >
                    {t.name[0]}
                  </span>
                  <div>
                    <div className="font-medium text-plum text-sm">{t.name}</div>
                    <div className="text-xs text-ink-500">
                      {t.role} · {t.service}
                    </div>
                  </div>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
