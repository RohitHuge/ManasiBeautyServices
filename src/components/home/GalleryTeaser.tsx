"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GALLERY } from "@/data/content";
import Reveal from "../Reveal";

export default function GalleryTeaser() {
  return (
    <section className="relative py-20 md:py-28 bg-soft-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Our Work
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                A Glimpse Into <em className="font-vibes text-rose not-italic">Our Studio</em>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-1.5 text-rose font-medium text-sm hover:gap-3 transition-all"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 columns-2 md:columns-3 gap-4 md:gap-5">
          {GALLERY.slice(0, 9).map((img, i) => (
            <Reveal key={i} delay={i * 80}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative mb-4 md:mb-5 break-inside-avoid rounded-brand overflow-hidden group cursor-pointer"
                style={{ aspectRatio: `1 / ${img.h}` }}
              >
                <img
                  src={img.src}
                  alt={img.tag}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-cream opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">{img.tag}</span>
                  <span className="text-[10px] tracking-widest uppercase opacity-80">
                    Manasi
                  </span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
