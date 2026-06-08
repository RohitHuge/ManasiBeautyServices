"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Mail, MessageCircle, Clock, Instagram, Facebook, Youtube,
  Send, Check, Sparkles,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/cn";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/data/content";

const SOCIALS = [
  { Icon: Instagram, label: "Instagram", href: SITE.social.instagram, handle: "@manasibeutyservices", count: "12.4k followers" },
  { Icon: Facebook, label: "Facebook", href: SITE.social.facebook, handle: "/manasibeutyservices", count: "8.2k likes" },
  { Icon: Youtube, label: "YouTube", href: SITE.social.youtube, handle: "@manasibeutyservices", count: "3.1k subscribers" },
];

export default function ContactPage() {
  const [data, setData] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Manasi! ${data.name ? `I'm ${data.name}.` : ""} ${data.service ? `Interested in: ${data.service}.` : ""} ${data.message}`;
    window.open(waLink(msg), "_blank");
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We'd Love to Hear From You"
        subtitle="Call, message, or drop by — our studio is open seven days a week."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-12 md:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6">
          {/* Contact details card */}
          <div className="lg:col-span-5 space-y-4">
            {[
              { Icon: MapPin, title: "Visit Us", lines: [SITE.address, `${SITE.city}, Maharashtra`], color: "bg-rose-100" },
              { Icon: Phone, title: "Call Us", lines: [SITE.phone], href: `tel:${SITE.phone}`, color: "bg-blush-100" },
              { Icon: MessageCircle, title: "WhatsApp", lines: ["Quick replies in 5 mins"], href: waLink(SITE.waMessage), color: "bg-green-100" },
              { Icon: Mail, title: "Email", lines: [SITE.email], href: `mailto:${SITE.email}`, color: "bg-cream-200" },
              { Icon: Clock, title: "Hours", lines: [SITE.hours], color: "bg-plum-50" },
            ].map(({ Icon, title, lines, href, color }, i) => {
              const inner = (
                <div className="flex items-start gap-4 p-5 bg-white rounded-brand-lg border border-rose-100 shadow-soft hover:shadow-card transition-shadow">
                  <span className={`h-11 w-11 rounded-full ${color} inline-flex items-center justify-center shrink-0`}>
                    <Icon className="h-5 w-5 text-plum" />
                  </span>
                  <div>
                    <h3 className="font-playfair text-lg text-plum font-semibold">{title}</h3>
                    {lines.map((l, j) => (
                      <p key={j} className="text-sm text-ink-700 break-words">{l}</p>
                    ))}
                  </div>
                </div>
              );
              return (
                <Reveal key={title} delay={i * 60}>
                  {href ? <a href={href} className="block">{inner}</a> : inner}
                </Reveal>
              );
            })}
          </div>

          {/* Quick form */}
          <Reveal delay={150} className="lg:col-span-7">
            <div className="bg-white rounded-brand-lg border border-rose-100 shadow-card p-6 md:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="h-16 w-16 mx-auto rounded-full bg-rose-100 inline-flex items-center justify-center mb-4">
                    <Check className="h-8 w-8 text-plum" strokeWidth={3} />
                  </div>
                  <h3 className="font-playfair text-2xl text-plum font-semibold">Message sent!</h3>
                  <p className="mt-2 text-ink-500">We've opened WhatsApp to complete your message. We typically reply within 30 minutes.</p>
                  <button
                    onClick={() => { setSent(false); setData({ name: "", phone: "", service: "", message: "" }); }}
                    className="mt-5 h-11 px-5 rounded-full bg-plum text-cream text-sm font-medium hover:bg-plum-600"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="font-playfair text-2xl md:text-3xl text-plum font-semibold">
                    Send Us a Quick Note
                  </h2>
                  <p className="mt-1 text-sm text-ink-500">We'll respond within 30 minutes during open hours.</p>

                  <form onSubmit={submit} className="mt-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Your name" value={data.name} onChange={(v) => setData({ ...data, name: v })} required />
                      <Field label="Phone" value={data.phone} onChange={(v) => setData({ ...data, phone: v })} type="tel" required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-plum">Service interested in</label>
                      <select
                        value={data.service}
                        onChange={(e) => setData({ ...data, service: e.target.value })}
                        className="mt-1.5 w-full h-11 px-3.5 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900"
                      >
                        <option value="">Select a service (optional)</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.label}>{s.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-plum">Message</label>
                      <textarea
                        value={data.message}
                        onChange={(e) => setData({ ...data, message: e.target.value })}
                        rows={5}
                        placeholder="How can we help you?"
                        className="mt-1.5 w-full p-3 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900 placeholder:text-ink-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 h-12 px-7 rounded-full bg-plum text-cream font-medium hover:bg-plum-600 transition-colors"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-soft-card py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-brand-lg overflow-hidden border border-rose-100 shadow-card">
              <iframe
                title="Manasi Beauty Services location map"
                src="https://www.google.com/maps?q=Baner+Road+Pune+Rosewood+Plaza&output=embed"
                loading="lazy"
                className="w-full h-72 md:h-96 grayscale-[15%]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Social follow strip */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">
                Follow Along
              </span>
              <h2 className="mt-3 font-playfair text-3xl sm:text-4xl md:text-5xl text-plum font-semibold">
                Join Our <em className="font-vibes text-rose not-italic">Community</em>
              </h2>
              <p className="mt-4 text-ink-500 flex items-center justify-center gap-1.5">
                Daily inspiration, behind-the-scenes, and <Sparkles className="h-3.5 w-3.5 text-rose" /> transformation stories.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {SOCIALS.map(({ Icon, label, href, handle, count }, i) => (
              <Reveal key={label} delay={i * 100}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 p-6 bg-white rounded-brand-lg border border-rose-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all"
                >
                  <span className="h-14 w-14 rounded-full bg-plum text-cream inline-flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="font-playfair text-xl text-plum font-semibold">{label}</div>
                    <div className="text-sm text-ink-700">{handle}</div>
                    <div className="text-xs text-rose mt-0.5">{count}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label, value, onChange, type = "text", required,
}: {
  label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-plum">
        {label} {required && <span className="text-rose">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full h-11 px-3.5 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900"
        required={required}
      />
    </div>
  );
}
