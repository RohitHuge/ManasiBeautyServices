"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Sparkles, CalendarCheck, ChevronRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/content";
import Reveal from "@/components/Reveal";

const SAMPLE_CONTENT = [
  "Beauty is a personal ritual — and like any ritual worth keeping, it begins with intention. The first thing to understand is that no two skins, no two heads of hair, and no two bridal dreams are the same. What works beautifully for your sister or best friend may not be right for you, and that's exactly what makes this work so joyful.",
  "We see brides every week who arrive carrying screenshots, magazine tear-sheets, and Pinterest boards. Some want the soft, dewy look of a Sunday morning. Others want the bold, unapologetic glamour of a film star. Our job is to listen — really listen — and then craft a look that feels unmistakably, confidently you.",
  "Here's a tip that never fails: invest in a 30-minute consultation before your big day. We use this time to study your skin undertones, your facial structure, your outfit, your jewellery, even the venue lighting. These small details, gathered together, are what separate a pretty look from a breathtaking one.",
  "At home, the simplest change with the biggest impact is consistency. Cleanse, tone, and moisturise — every single night, no exceptions. In three weeks, you'll see a difference. In three months, you won't recognise your own skin. This is the unglamorous truth of beauty: it rewards patience, not panic.",
  "Finally, remember that the best makeup, the most beautiful hair, the most intricate mehendi — none of it should ever feel like a mask. It should feel like the most confident, most radiant, most yourself you've ever been. That is the only standard we hold ourselves to.",
];

const TIPS = [
  "Always do a trial run before any major occasion — at least 2 weeks in advance.",
  "Hydration is the single most underrated beauty secret. Drink your water.",
  "Invest in tools, not just products. A good brush changes everything.",
  "Less is more with skincare — layering 10 actives is not better than the right 3.",
  "Sleep on a silk pillowcase. Yes, really. Your skin and hair will thank you.",
];

export default function BlogPost({
  post,
  related,
}: {
  post: (typeof BLOG_POSTS)[number];
  related: (typeof BLOG_POSTS)[number][];
}) {
  return (
    <article>
      {/* Hero */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-1 text-xs text-ink-500">
            <Link href="/" className="hover:text-rose">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/blog" className="hover:text-rose">Blog</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-plum line-clamp-1">{post.category}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 font-medium">
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-ink-500">
                <Clock className="h-3 w-3" />
                {post.readTime}
              </span>
            </div>
            <h1 className="mt-4 font-playfair text-3xl sm:text-4xl md:text-6xl text-plum font-semibold leading-[1.1]">
              {post.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-ink-700 leading-relaxed">
              {post.excerpt}
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm">
              <span className="h-10 w-10 rounded-full bg-plum text-cream inline-flex items-center justify-center font-playfair text-lg">
                M
              </span>
              <div>
                <div className="font-medium text-plum">Manasi Patil</div>
                <div className="text-xs text-ink-500">Founder · Manasi Beauty</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aspect-[16/9] rounded-brand-lg overflow-hidden shadow-card">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Content */}
      <section className="py-12 md:py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-manasi space-y-5 text-ink-700 leading-relaxed text-base md:text-lg">
            {SAMPLE_CONTENT.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            {/* Tip box */}
            <div className="my-10 rounded-brand-lg bg-plum text-cream p-6 md:p-8 shadow-plum">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-blush" />
                <span className="text-xs tracking-[0.3em] uppercase text-blush font-medium">
                  Pro Tip
                </span>
              </div>
              <p className="font-playfair text-xl md:text-2xl text-cream leading-snug">
                {TIPS[Math.floor(Math.random() * TIPS.length)]}
              </p>
            </div>

            {SAMPLE_CONTENT.slice(0, 2).map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <h2 className="font-playfair text-2xl md:text-3xl text-plum font-semibold pt-6">
              Key Takeaways
            </h2>
            <ul className="space-y-3 pl-0 list-none">
              {TIPS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-rose shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-brand-lg bg-soft-card border border-rose-100 p-6 md:p-8 text-center">
            <h3 className="font-playfair text-2xl md:text-3xl text-plum font-semibold">
              Inspired by this look?
            </h3>
            <p className="mt-2 text-ink-500">
              Book a session and let our team bring it to life — beautifully.
            </p>
            <Link
              href="/book"
              className="group mt-5 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-plum text-cream font-medium hover:bg-plum-600 transition-colors"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Session
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 md:py-20 bg-soft-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-playfair text-2xl md:text-3xl text-plum font-semibold mb-8 text-center">
              Keep <em className="font-vibes text-rose not-italic">Reading</em>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group block bg-white rounded-brand-lg overflow-hidden shadow-soft border border-rose-100 hover:shadow-card transition-shadow"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-rose-600 font-medium">{p.category}</span>
                    <h3 className="mt-1 font-playfair text-lg text-plum font-semibold leading-snug group-hover:text-rose transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
