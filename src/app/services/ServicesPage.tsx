"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Star, Phone, MessageCircle, Crown } from "lucide-react";
import { waLink } from "@/lib/cn";
import { SITE } from "@/lib/site";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

type Service = {
  id: string;
  label: string;
  tagline: string;
  items: string[];
  extras?: {
    id: string;
    name: string;
    description: string;
    items: string[];
    price?: string;
    highlight?: string;
  }[];
};

export default function ServicesPage({ services }: { services: Service[] }) {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((s) => s.id === active)!;

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Beauty, Tailored to You"
        subtitle="From everyday glow-ups to bridal dreams — explore our complete menu of expert beauty services in Pune."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Sticky tabs */}
      <div className="sticky top-16 md:top-20 z-30 bg-cream/95 backdrop-blur border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto no-scrollbar py-3 -mx-4 px-4">
            {services.map((s) => {
              const isActive = active === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`shrink-0 px-4 md:px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-plum text-cream shadow-soft"
                      : "text-ink-700 hover:bg-rose-50"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="py-14 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              id={current.id}
              className="scroll-mt-32"
            >
              <Reveal>
                <div className="max-w-3xl">
                  <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                    {current.label}
                  </h2>
                  <p className="mt-3 text-lg text-ink-500 italic font-vibes text-rose text-2xl md:text-3xl">
                    {current.tagline}
                  </p>
                </div>
              </Reveal>

              {current.extras ? (
                <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                  {current.extras.map((pkg, i) => (
                    <Reveal key={pkg.id} delay={i * 100}>
                      <motion.div
                        whileHover={{ y: -6 }}
                        className={`relative h-full rounded-brand-lg p-6 md:p-7 border ${
                          pkg.highlight
                            ? "bg-plum text-cream border-plum shadow-plum"
                            : "bg-white text-ink-900 border-rose-100"
                        } hover:shadow-card transition-shadow`}
                      >
                        {pkg.highlight && (
                          <span
                            className={`absolute -top-3 left-6 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                              pkg.highlight === "Best Value"
                                ? "bg-rose text-cream"
                                : "bg-blush text-plum"
                            }`}
                          >
                            {pkg.highlight === "Best Value" ? <Crown className="h-3 w-3" /> : <Star className="h-3 w-3" />}
                            {pkg.highlight}
                          </span>
                        )}

                        <h3 className={`font-playfair text-2xl font-semibold ${pkg.highlight ? "text-cream" : "text-plum"}`}>
                          {pkg.name}
                        </h3>
                        <p className={`mt-2 text-sm ${pkg.highlight ? "text-cream-200/85" : "text-ink-500"}`}>
                          {pkg.description}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {pkg.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm">
                              <span className={`mt-0.5 h-4 w-4 rounded-full inline-flex items-center justify-center shrink-0 ${
                                pkg.highlight ? "bg-cream/20" : "bg-rose-50"
                              }`}>
                                <Check className={`h-2.5 w-2.5 ${pkg.highlight ? "text-cream" : "text-plum"}`} strokeWidth={3} />
                              </span>
                              <span className={pkg.highlight ? "text-cream-200/90" : "text-ink-700"}>
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 pt-5 border-t border-current/10 flex items-center justify-between gap-3">
                          <div>
                            <p className={`text-[10px] uppercase tracking-wider ${pkg.highlight ? "text-cream-200/70" : "text-ink-500"}`}>
                              Starting from
                            </p>
                            <p className={`font-playfair text-xl font-semibold ${pkg.highlight ? "text-cream" : "text-plum"}`}>
                              {pkg.price}
                            </p>
                          </div>
                          <Link
                            href="/book"
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                              pkg.highlight
                                ? "bg-cream text-plum hover:bg-blush"
                                : "bg-plum text-cream hover:bg-plum-600"
                            }`}
                          >
                            Book Now
                          </Link>
                        </div>
                      </motion.div>
                    </Reveal>
                  ))}
                </div>
              ) : (
                <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                  {current.items.map((item, i) => {
                    const [name, ...rest] = item.split(" — ");
                    const desc = rest.join(" — ");
                    return (
                      <Reveal key={name} delay={i * 60}>
                        <motion.div
                          whileHover={{ y: -3 }}
                          className="group flex gap-4 p-5 md:p-6 bg-white border border-rose-100 rounded-brand-lg hover:shadow-card transition-shadow"
                        >
                          <span className="h-11 w-11 shrink-0 rounded-full bg-rose-50 inline-flex items-center justify-center group-hover:bg-rose group-hover:text-cream transition-colors">
                            <Sparkles className="h-4 w-4 text-plum group-hover:text-cream" />
                          </span>
                          <div className="flex-1">
                            <h3 className="font-playfair text-lg text-plum font-semibold">{name}</h3>
                            {desc && <p className="mt-1 text-sm text-ink-500 leading-relaxed">{desc}</p>}
                            <Link
                              href="/book"
                              className="mt-3 inline-flex items-center gap-1 text-xs text-rose font-medium hover:gap-2 transition-all"
                            >
                              Book this →
                            </Link>
                          </div>
                        </motion.div>
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-12 md:py-16 bg-soft-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-playfair text-2xl md:text-3xl text-plum font-semibold">
            Not sure which service is right for you?
          </h3>
          <p className="mt-2 text-ink-500">Call us for a free consultation — we love helping.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-plum text-cream font-medium hover:bg-plum-600 transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={waLink(`Hi Manasi, I'd like a free consultation for a beauty service.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-green-500 text-white font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
