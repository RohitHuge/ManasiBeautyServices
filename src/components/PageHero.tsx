"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative pt-28 md:pt-36 pb-14 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-cream" />
      <div className="absolute inset-0 bg-hero-gradient opacity-90" />
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-blush-100 blur-3xl opacity-50 animate-blob"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-20 w-[360px] h-[360px] rounded-full bg-rose-100 blur-3xl opacity-50 animate-blob"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1 text-xs text-ink-500">
            <Link href="/" className="hover:text-rose">Home</Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3" />
                {b.href ? (
                  <Link href={b.href} className="hover:text-rose">{b.label}</Link>
                ) : (
                  <span className="text-plum">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-3 font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-plum font-semibold leading-[1.05]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-ink-700 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
