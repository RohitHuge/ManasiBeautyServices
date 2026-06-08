"use client";

import { motion } from "framer-motion";
import { Star, Quote, Instagram, Facebook, Youtube, ExternalLink } from "lucide-react";
import { TESTIMONIALS } from "@/data/content";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/cn";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const FEATURED = TESTIMONIALS.slice(0, 3);
const COLORS = ["#F4B8C1", "#C9956C", "#E8C19B", "#68265C", "#F4DCC2", "#8E4A82"];

const RATING_BREAKDOWN = [
  { star: 5, pct: 90 },
  { star: 4, pct: 8 },
  { star: 3, pct: 2 },
  { star: 2, pct: 0 },
  { star: 1, pct: 0 },
];

const SOCIAL_FEED = [
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Real Stories"
        title="Words From Our Glow-Getter"
        subtitle="Every review is a relationship — a story of trust, transformation, and warmth. Here's what our beautiful clients have shared."
        breadcrumbs={[{ label: "Testimonials" }]}
      />

      {/* Featured large quote cards */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-8">
          {FEATURED.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <motion.figure
                initial={{ x: i % 2 === 0 ? -30 : 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`relative grid md:grid-cols-12 gap-6 md:gap-8 items-center bg-white rounded-brand-lg p-6 md:p-10 shadow-soft border border-rose-100`}
              >
                <div className="md:col-span-2 flex md:flex-col items-center md:items-start gap-3">
                  <span
                    className="h-16 w-16 md:h-20 md:w-20 rounded-full inline-flex items-center justify-center text-cream font-playfair text-2xl md:text-3xl font-semibold shrink-0"
                    style={{ background: COLORS[i] }}
                  >
                    {t.name[0]}
                  </span>
                </div>
                <div className="md:col-span-10 relative">
                  <Quote className="absolute -top-2 -left-2 h-10 w-10 text-blush-100" />
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-rose text-rose" />
                    ))}
                  </div>
                  <blockquote className="font-playfair text-xl md:text-3xl text-plum leading-relaxed">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="font-semibold text-plum">{t.name}</span>
                    <span className="text-ink-500">· {t.role}</span>
                    <span className="text-ink-500">· {t.service}</span>
                  </figcaption>
                </div>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Rating summary */}
      <section className="py-16 md:py-20 bg-soft-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="text-center md:text-left">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Overall Rating
              </span>
              <div className="mt-4 flex items-baseline justify-center md:justify-start gap-3">
                <span className="font-playfair text-7xl text-plum font-semibold">4.9</span>
                <span className="text-ink-500 text-lg">/ 5</span>
              </div>
              <div className="mt-2 flex items-center justify-center md:justify-start gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-rose text-rose" />
                ))}
              </div>
              <p className="mt-3 text-sm text-ink-500">
                Based on <strong className="text-plum">312</strong> Google reviews
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-3">
              {RATING_BREAKDOWN.map(({ star, pct }) => (
                <div key={star} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-plum w-8 flex items-center gap-1">
                    {star} <Star className="h-3 w-3 fill-rose text-rose" />
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-rose-50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: star * 0.1 }}
                      className="h-full bg-gradient-to-r from-rose to-plum rounded-full"
                    />
                  </div>
                  <span className="text-xs text-ink-500 w-10 text-right">{pct}%</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* More reviews grid */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                More <em className="font-vibes text-rose not-italic">Love</em>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name + i} delay={i * 80}>
                <motion.figure
                  whileHover={{ y: -4 }}
                  className="h-full bg-white rounded-brand-lg p-6 shadow-soft border border-rose-100 hover:shadow-card transition-shadow"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-rose text-rose" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-ink-700 leading-relaxed">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span
                      className="h-10 w-10 rounded-full inline-flex items-center justify-center text-cream font-medium"
                      style={{ background: COLORS[i % COLORS.length] }}
                    >
                      {t.name[0]}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-plum">{t.name}</div>
                      <div className="text-xs text-ink-500">{t.service}</div>
                    </div>
                  </figcaption>
                </motion.figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://g.page/manasibeautyservices"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full border-2 border-plum/20 text-plum font-medium hover:border-plum hover:bg-plum hover:text-cream transition-colors"
            >
              Leave a Review on Google
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Social love */}
      <section className="py-16 md:py-24 bg-soft-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Social Love
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Join Our <em className="font-vibes text-rose not-italic">Community</em>
              </h2>
              <p className="mt-4 text-ink-500">
                Follow <a href={SITE.social.instagram} target="_blank" rel="noreferrer" className="text-rose hover:underline">@manasibeutyservices</a> for daily inspiration 💕
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {SOCIAL_FEED.map((src, i) => (
              <Reveal key={i} delay={i * 60}>
                <a
                  href={SITE.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="block relative aspect-square rounded-brand overflow-hidden group"
                >
                  <img src={src} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-plum/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Instagram className="h-6 w-6 text-cream" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[
              { Icon: Instagram, label: "Instagram", href: SITE.social.instagram, count: "12.4k" },
              { Icon: Facebook, label: "Facebook", href: SITE.social.facebook, count: "8.2k" },
              { Icon: Youtube, label: "YouTube", href: SITE.social.youtube, count: "3.1k" },
            ].map(({ Icon, label, href, count }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white border border-rose-100 text-plum text-sm font-medium hover:shadow-soft transition-shadow"
              >
                <Icon className="h-4 w-4" />
                {label}
                <span className="text-ink-500 text-xs">· {count}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
