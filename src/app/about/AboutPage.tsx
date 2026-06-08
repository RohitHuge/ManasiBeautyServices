"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Shield, Leaf, HandHeart, Award, Sparkles, Users, Calendar, Smile } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const TEAM = [
  { name: "Manasi Patil", role: "Founder & Head Beautician", years: 12, specialty: "Bridal Specialist", color: "#F4B8C1", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80" },
  { name: "Roshni K.", role: "Hair Specialist", years: 8, specialty: "Color & Keratin", color: "#C9956C", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80" },
  { name: "Priya N.", role: "Skin Care Expert", years: 6, specialty: "Facials & De-Tan", color: "#E8C19B", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&q=80" },
  { name: "Sneha D.", role: "Nail Artist", years: 5, specialty: "Nail Art & Extensions", color: "#68265C", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80" },
  { name: "Asha M.", role: "Mehendi Artist", years: 10, specialty: "Bridal Mehendi", color: "#8E4A82", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80" },
];

const VALUES = [
  { Icon: Heart, title: "Passion", desc: "Beauty is our art, not just our work.", color: "from-blush-100 to-rose-50" },
  { Icon: Shield, title: "Trust", desc: "Honest pricing, no hidden charges.", color: "from-rose-50 to-cream-200" },
  { Icon: Leaf, title: "Safety", desc: "Premium, skin-safe products always.", color: "from-cream-200 to-blush-100" },
  { Icon: HandHeart, title: "Care", desc: "You're family, not just a client.", color: "from-blush-100 to-rose-100" },
  { Icon: Award, title: "Excellence", desc: "We don't stop till you love the look.", color: "from-rose-100 to-cream-200" },
];

const STATS = [
  { Icon: Users, value: 500, suffix: "+", label: "Happy Clients" },
  { Icon: Calendar, value: 10, suffix: "+", label: "Years of Experience" },
  { Icon: Sparkles, value: 25, suffix: "+", label: "Beauty Services" },
  { Icon: Smile, value: 100, suffix: "%", label: "Client Satisfaction" },
];

const CERTS = ["VLCC", "Lakme Academy", "O3+", "Lotus", "L'Oréal Professionnel", "Schwarzkopf"];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const dur = 1600;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);

  return (
    <span ref={ref} className="font-playfair text-4xl md:text-5xl text-plum font-semibold">
      {val}{suffix}
    </span>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title={<>The Heart Behind <em className="font-vibes text-rose not-italic">the Glow</em></>}
        subtitle="A decade of artistry, a thousand smiles, and one unwavering belief — every woman deserves to feel beautiful."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-brand-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=900&q=85"
                alt="Manasi at work"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/30 to-transparent" />
            </div>
            <div className="hidden lg:block absolute" />
          </Reveal>

          <Reveal delay={150}>
            <div>
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Meet Manasi
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold leading-tight">
                Beauty, Born From <em className="font-vibes text-rose not-italic">Love</em>
              </h2>
              <p className="mt-5 text-ink-700 leading-relaxed">
                Manasi Beauty Services was born from a simple belief — every woman deserves
                to feel beautiful, confident, and pampered. What started as a small
                parlour with a big dream has grown into a trusted name for hundreds of
                women in Pune.
              </p>
              <p className="mt-4 text-ink-700 leading-relaxed">
                Trained at VLCC and certified by Lakme, Manasi brings over a decade of
                artistry, warmth, and quiet expertise to every single client who sits in
                her chair. From a quiet corner parlour to a full beauty destination — the
                journey has been nothing short of magical.
              </p>
              <p className="mt-4 text-ink-700 leading-relaxed font-vibes text-2xl text-rose">
                "We don't just do beauty. We reveal it."
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28 bg-soft-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                The Team
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Meet Our <em className="font-vibes text-rose not-italic">Artists</em>
              </h2>
              <p className="mt-4 text-ink-500">
                Skilled hands, kind hearts, and a genuine love for the craft.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="group bg-white rounded-brand-lg overflow-hidden shadow-soft border border-rose-100 hover:shadow-card transition-all"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-rose-50">
                    <img
                      src={m.img}
                      alt={m.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-playfair text-lg text-plum font-semibold leading-tight">
                      {m.name}
                    </h3>
                    <p className="text-sm text-ink-500 mt-0.5">{m.role}</p>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-ink-500">{m.years} yrs exp.</span>
                      <span
                        className="px-2 py-1 rounded-full text-cream font-medium"
                        style={{ background: m.color }}
                      >
                        {m.specialty}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                What We Stand For
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Our <em className="font-vibes text-rose not-italic">Values</em>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
            {VALUES.map(({ Icon, title, desc, color }, i) => (
              <Reveal key={title} delay={i * 80}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`group text-center h-full p-6 rounded-brand-lg bg-gradient-to-br ${color} border border-rose-100`}
                >
                  <span className="inline-flex h-14 w-14 rounded-full bg-cream items-center justify-center mb-4 shadow-soft group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-plum" />
                  </span>
                  <h3 className="font-playfair text-lg text-plum font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm text-ink-500 leading-relaxed">{desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20 bg-plum-rose text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 text-center">
          {STATS.map(({ Icon, value, suffix, label }, i) => (
            <Reveal key={label} delay={i * 100}>
              <div>
                <Icon className="h-6 w-6 mx-auto mb-3 text-blush" />
                <Counter to={value} suffix={suffix} />
                <p className="mt-2 text-sm text-cream-200/85 uppercase tracking-wider">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 md:py-28 bg-soft-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
              Trained & Certified
            </span>
            <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
              Always <em className="font-vibes text-rose not-italic">Learning</em>
            </h2>
            <p className="mt-4 text-ink-500 max-w-xl mx-auto">
              Our team is regularly trained in the latest techniques, trends, and tools
              by the industry's most respected names.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTS.map((c, i) => (
              <Reveal key={c} delay={i * 60}>
                <div className="aspect-[3/2] rounded-brand bg-white border border-rose-100 flex items-center justify-center px-3 hover:shadow-soft transition-shadow">
                  <span className="font-playfair text-sm md:text-base text-plum font-semibold tracking-wide">
                    {c}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
