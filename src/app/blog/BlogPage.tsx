"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Search } from "lucide-react";
import { BLOG_POSTS } from "@/data/content";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const CATEGORIES = ["All", "Bridal Tips", "Skin Care", "Hair Care", "Nail Trends", "Festive Looks", "DIY Home Remedies"];

export default function BlogPage() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const posts = BLOG_POSTS.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (q === "" || p.title.toLowerCase().includes(q.toLowerCase()))
  );

  const [hero, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Beauty Journal"
        title="Tips, Trends & Tales"
        subtitle="Expert advice, insider secrets, and heartfelt stories from our beauty team."
        breadcrumbs={[{ label: "Blog" }]}
      />

      {/* Filters */}
      <section className="py-6 bg-cream border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {CATEGORIES.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    active ? "bg-plum text-cream" : "bg-rose-50 text-ink-700 hover:bg-rose-100"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search articles..."
              className="w-full md:w-72 h-11 pl-10 pr-4 rounded-full bg-white border border-rose-100 text-ink-900 placeholder:text-ink-500 focus:border-rose outline-none"
            />
          </div>
        </div>
      </section>

      {/* Magazine grid */}
      <section className="py-12 md:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hero && (
            <Reveal>
              <Link
                href={`/blog/${hero.slug}`}
                className="group block grid md:grid-cols-2 gap-6 md:gap-10 bg-white rounded-brand-lg overflow-hidden shadow-soft border border-rose-100 hover:shadow-card transition-shadow mb-10"
              >
                <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img
                    src={hero.image}
                    alt={hero.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 font-medium">
                      Featured · {hero.category}
                    </span>
                    <span className="flex items-center gap-1 text-ink-500">
                      <Clock className="h-3 w-3" />
                      {hero.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-playfair text-2xl md:text-4xl text-plum font-semibold leading-tight group-hover:text-rose transition-colors">
                    {hero.title}
                  </h2>
                  <p className="mt-3 text-ink-700 leading-relaxed">{hero.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-rose text-sm font-medium">
                    Read Article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80}>
                <motion.article
                  whileHover={{ y: -4 }}
                  className="group h-full bg-white rounded-brand-lg overflow-hidden shadow-soft border border-rose-100 hover:shadow-card transition-shadow"
                >
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-ink-500">
                        <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-medium">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="mt-3 font-playfair text-lg text-plum font-semibold leading-snug group-hover:text-rose transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-500 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              </Reveal>
            ))}
          </div>

          {posts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-ink-500">No articles match your search.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
