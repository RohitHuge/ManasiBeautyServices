"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export default function BookingCTA() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-plum-rose" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(244,184,193,0.4) 0, transparent 30%), radial-gradient(circle at 82% 78%, rgba(249,225,129,0.25) 0, transparent 35%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23FDF6F0'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/15 backdrop-blur text-cream text-xs tracking-[0.3em] uppercase font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            Book Your Session
          </div>
          <h2 className="mt-5 font-playfair text-3xl sm:text-4xl md:text-6xl text-cream font-semibold leading-tight">
            Ready to Look <em className="font-vibes text-blush not-italic">Your Best?</em>
          </h2>
          <p className="mt-5 text-cream-200/90 text-lg max-w-xl mx-auto">
            Book your session today and let our team craft the glow you've been dreaming of.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 h-14 px-8 rounded-full bg-cream text-plum font-medium shadow-2xl hover:scale-[1.03] transition-transform"
            >
              Book Now — It's Free
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center h-14 px-8 rounded-full border-2 border-cream/40 text-cream font-medium hover:bg-cream hover:text-plum transition-colors"
            >
              View Services
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cream-200/85">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              No advance payment required
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Easy cancellation · 24h notice</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
