"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { GALLERY } from "@/data/content";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const FILTERS = ["All", "Bridal", "Hair", "Makeup", "Nails", "Mehendi", "Facials", "Festive"];

const ENHANCED = [
  ...GALLERY,
  { src: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=800&q=80", tag: "Festive", h: 1 },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", tag: "Festive", h: 1.2 },
  { src: "https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=800&q=80", tag: "Bridal", h: 1.1 },
  { src: "https://images.unsplash.com/photo-1571646034647-52e6ea84b28c?w=800&q=80", tag: "Bridal", h: 1.2 },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80", tag: "Bridal", h: 1.3 },
  { src: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80", tag: "Mehendi", h: 1 },
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80", tag: "Facials", h: 1 },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80", tag: "Hair", h: 1 },
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80", tag: "Nails", h: 1 },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80", tag: "Hair", h: 1.1 },
];

const BEFORE_AFTER = [
  {
    label: "Hair Color Transformation",
    before: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    after: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80",
  },
  {
    label: "Glow Facial",
    before: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80",
    after: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
  },
  {
    label: "Bridal Makeup",
    before: "https://images.unsplash.com/photo-1532635241-17e820acc59f?w=600&q=80",
    after: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
  },
];

function BeforeAfter({ label, before, after }: { label: string; before: string; after: string }) {
  const [pos, setPos] = useState(50);
  return (
    <div className="rounded-brand-lg overflow-hidden bg-white border border-rose-100 shadow-soft">
      <div className="relative aspect-[4/3] select-none">
        <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img src={before} alt="Before" className="w-full h-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} />
        </div>
        <div className="absolute top-0 bottom-0 w-1 bg-cream shadow-soft" style={{ left: `${pos}%` }} />
        <div
          className="absolute top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream border-2 border-plum inline-flex items-center justify-center shadow-card cursor-ew-resize"
          style={{ left: `${pos}%` }}
        >
          <MoveHorizontal className="h-4 w-4 text-plum" />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label={`${label} comparison slider`}
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-plum text-cream text-xs font-medium">Before</span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-rose text-cream text-xs font-medium">After</span>
      </div>
      <div className="p-4 text-center">
        <h3 className="font-playfair text-lg text-plum font-semibold">{label}</h3>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? ENHANCED : ENHANCED.filter((g) => g.tag === filter)),
    [filter]
  );

  const openAt = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % filtered.length));
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));

  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="A Gallery of Glowing Moments"
        subtitle="Every photo is a story — of trust, of transformation, of women feeling their most beautiful self."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      {/* Filter chips */}
      <section className="sticky top-16 md:top-20 z-30 bg-cream/95 backdrop-blur border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-3 -mx-4 px-4">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-plum text-cream"
                      : "bg-rose-50 text-ink-700 hover:bg-rose-100"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry grid */}
      <section className="py-12 md:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-5"
            >
              {filtered.map((img, i) => (
                <motion.button
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  onClick={() => openAt(i)}
                  className="relative mb-4 md:mb-5 break-inside-avoid rounded-brand overflow-hidden group cursor-pointer w-full"
                  style={{ aspectRatio: `1 / ${img.h}` }}
                >
                  <img
                    src={img.src}
                    alt={img.tag}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/0 to-plum/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-cream opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">{img.tag}</span>
                    <span className="text-[10px] tracking-widest uppercase opacity-80">Manasi</span>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-20 md:py-28 bg-soft-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Real Transformations
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Before & <em className="font-vibes text-rose not-italic">After</em>
              </h2>
              <p className="mt-4 text-ink-500">Drag the slider to reveal the magic.</p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {BEFORE_AFTER.map((b, i) => (
              <Reveal key={b.label} delay={i * 100}>
                <BeforeAfter {...b} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video reel */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Watch the Magic
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Behind the <em className="font-vibes text-rose not-italic">Chair</em>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80",
              "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
              "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
              "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80",
            ].map((src, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="relative aspect-[9/16] rounded-brand-lg overflow-hidden group cursor-pointer shadow-soft">
                  <img src={src} alt="Reel" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-plum/30 group-hover:bg-plum/50 transition-colors flex items-center justify-center">
                    <div className="h-14 w-14 rounded-full bg-cream/90 inline-flex items-center justify-center shadow-2xl">
                      <span className="w-0 h-0 border-y-8 border-y-transparent border-l-[12px] border-l-plum ml-1" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-plum-900/95 backdrop-blur flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute top-5 right-5 h-11 w-11 rounded-full bg-cream/10 hover:bg-cream/20 text-cream inline-flex items-center justify-center"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 md:left-8 h-11 w-11 rounded-full bg-cream/10 hover:bg-cream/20 text-cream inline-flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 md:right-8 h-11 w-11 rounded-full bg-cream/10 hover:bg-cream/20 text-cream inline-flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={filtered[lightbox].src}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-brand-lg shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream text-sm">
              {filtered[lightbox].tag} · {lightbox + 1} / {filtered.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
