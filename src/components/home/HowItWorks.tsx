"use client";

import { motion } from "framer-motion";
import { Search, CalendarDays, Sparkles } from "lucide-react";
import Reveal from "../Reveal";

const STEPS = [
  {
    Icon: Search,
    step: "Step 1",
    title: "Pick Your Service",
    desc: "Browse our full menu of treatments and pick the one that calls to you.",
  },
  {
    Icon: CalendarDays,
    step: "Step 2",
    title: "Book a Slot",
    desc: "Choose a date and time that works for your schedule — under 60 seconds.",
  },
  {
    Icon: Sparkles,
    step: "Step 3",
    title: "Relax & Glow",
    desc: "We handle the rest. Sit back, breathe deep, and enjoy the transformation.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-20 md:py-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              How It Works
            </span>
            <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
              Three Simple Steps <em className="font-vibes text-rose not-italic">to Glow</em>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 md:mt-20 relative">
          {/* Dashed connector */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 dashed-line opacity-50" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 relative">
            {STEPS.map(({ Icon, step, title, desc }, i) => (
              <Reveal key={title} delay={i * 150}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="text-center md:px-4"
                >
                  <div className="relative inline-flex">
                    <div className="h-24 w-24 rounded-full bg-cream border-2 border-rose-200 inline-flex items-center justify-center shadow-soft">
                      <Icon className="h-9 w-9 text-plum" strokeWidth={1.5} />
                    </div>
                    <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-rose text-cream text-xs font-semibold inline-flex items-center justify-center shadow-soft">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-5 text-xs tracking-[0.3em] uppercase text-rose font-medium">
                    {step}
                  </p>
                  <h3 className="mt-2 font-playfair text-xl md:text-2xl text-plum font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed max-w-xs mx-auto">
                    {desc}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
