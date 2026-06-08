"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Star, ShieldCheck, Home, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] md:min-h-[92vh] flex items-center overflow-hidden pt-24 md:pt-28">
      {/* Background layers */}
      <div className="absolute inset-0 bg-cream" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div
        aria-hidden
        className="absolute -top-20 -right-32 w-[420px] h-[420px] rounded-full bg-blush-100 blur-3xl opacity-60 animate-blob"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-20 w-[360px] h-[360px] rounded-full bg-rose-100 blur-3xl opacity-50 animate-blob"
        style={{ animationDelay: "4s" }}
      />

      {/* Floating petals */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute block w-3 h-4 bg-blush-200 rounded-full rotate-45 opacity-60"
            style={{
              top: `${10 + i * 11}%`,
              left: `${5 + (i * 13) % 80}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [45, 90, 45],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 6 + (i % 3),
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Text content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-medium"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Pune's most-loved beauty destination
          </motion.div>

          <h1 className="mt-5 font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-plum leading-[1.05]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                Where Every Woman
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block italic font-vibes text-rose text-5xl sm:text-6xl md:text-7xl"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                deserves to
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block shimmer-text"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                Glow ✨
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 text-base sm:text-lg text-ink-700 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Expert beauty services at our parlour or your doorstep — trusted by
            hundreds of happy women across Pune.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <Link
              href="/book"
              className="group inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-plum text-cream font-medium shadow-plum hover:bg-plum-600 hover:scale-[1.02] transition-all"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center h-14 px-7 rounded-full border-2 border-plum/20 text-plum font-medium hover:bg-plum hover:text-cream hover:border-plum transition-colors"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm"
          >
            {[
              { Icon: Star, label: "500+ Happy Clients" },
              { Icon: ShieldCheck, label: "Certified Beauticians" },
              { Icon: Home, label: "Home Service Available" },
              { Icon: Clock, label: "7 Days Open" },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 justify-center lg:justify-start text-ink-700"
              >
                <span className="h-8 w-8 rounded-full bg-blush-100 inline-flex items-center justify-center shrink-0">
                  <Icon className="h-3.5 w-3.5 text-plum" />
                </span>
                <span className="leading-tight">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] max-w-md mx-auto">
            <div className="absolute inset-0 rounded-brand-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&q=85"
                alt="Bridal makeup transformation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/30 via-transparent to-transparent" />
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-12 bg-cream rounded-brand shadow-card p-3 flex items-center gap-2 w-52"
            >
              <div className="h-10 w-10 rounded-full bg-rose-100 inline-flex items-center justify-center">
                <Star className="h-4 w-4 text-rose fill-rose" />
              </div>
              <div>
                <div className="font-medium text-plum text-sm">4.9 / 5 Rating</div>
                <div className="text-xs text-ink-500">312 Google Reviews</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 bottom-16 bg-cream rounded-brand shadow-card p-3 w-56"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["F4B8C1","C9956C","E8C19B","68265C"].map((c, i) => (
                    <span
                      key={i}
                      className="h-7 w-7 rounded-full border-2 border-cream"
                      style={{ background: `#${c}` }}
                    />
                  ))}
                </div>
                <div className="text-xs">
                  <div className="font-medium text-plum">12 booked today</div>
                  <div className="text-ink-500">Bridal · Facial · Hair</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full border-2 border-dashed border-rose-200"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-ink-500">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-8 w-px bg-rose animate-pulse" />
      </div>
    </section>
  );
}
