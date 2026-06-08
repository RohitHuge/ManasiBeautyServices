"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/content";
import Reveal from "../Reveal";

export default function BlogTeaser() {
  return (
    <section className="relative py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Beauty Journal
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Tips, Trends & <em className="font-vibes text-rose not-italic">Tales</em>
              </h2>
            </div>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-rose font-medium text-sm hover:gap-3 transition-all"
            >
              All Articles
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 100}>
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
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-ink-500">
                      <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 font-medium">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-playfair text-lg md:text-xl text-plum font-semibold leading-snug group-hover:text-rose transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-500 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-rose text-sm font-medium">
                      Read More
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
