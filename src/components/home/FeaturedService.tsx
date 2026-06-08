"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Crown } from "lucide-react";
import Reveal from "../Reveal";

export default function FeaturedService() {
  return (
    <section className="relative py-20 md:py-28 bg-soft-card overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-blush-100 blur-3xl opacity-50"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-brand-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=85"
                alt="Signature Bridal Package"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-plum/40 via-transparent to-transparent" />
              <div className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blush text-plum text-xs font-medium">
                <Crown className="h-3.5 w-3.5" />
                This Month's Spotlight
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div>
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Signature Service
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold leading-tight">
                Royal Bridal <em className="font-vibes text-rose not-italic">Package</em>
              </h2>
              <p className="mt-4 text-ink-700 leading-relaxed">
                The complete bridal journey — from the first pre-bridal facial to the final
                touch-up before the mandap. Designed for the bride who wants everything
                handled with grace.
              </p>

              <ul className="mt-7 space-y-3">
                {[
                  "Airbrush flawless finish makeup",
                  "Custom bridal hairstyle with trial",
                  "Bridal mehendi — full hands & feet",
                  "3 pre-bridal skincare sessions",
                  "Engagement look included",
                ].map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 h-5 w-5 rounded-full bg-rose-100 inline-flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3 text-plum" strokeWidth={3} />
                    </span>
                    <span className="text-ink-700">{item}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div>
                  <p className="text-xs text-ink-500 uppercase tracking-wider">Starting from</p>
                  <p className="font-playfair text-3xl text-plum font-semibold">₹45,000</p>
                </div>
                <Link
                  href="/services#bridal"
                  className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-plum text-cream font-medium hover:bg-plum-600 transition-colors"
                >
                  Book Royal Package
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center h-12 px-6 rounded-full border-2 border-plum/20 text-plum font-medium hover:border-plum hover:bg-plum hover:text-cream transition-colors"
                >
                  Get Custom Quote
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
