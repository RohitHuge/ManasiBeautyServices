"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/content";
import Reveal from "../Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-20 md:py-28 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              Questions, Answered
            </span>
            <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
              Frequently <em className="font-vibes text-rose not-italic">Asked</em>
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 50}>
                <div
                  className={`rounded-brand-lg border transition-all ${
                    isOpen
                      ? "bg-white border-rose-200 shadow-card"
                      : "bg-white border-rose-100"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 md:px-6 py-4 md:py-5 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-playfair text-base md:text-lg text-plum font-medium">
                      {f.q}
                    </span>
                    <span className="h-9 w-9 rounded-full bg-rose-50 text-plum inline-flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 md:px-6 pb-5 text-sm md:text-base text-ink-700 leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
