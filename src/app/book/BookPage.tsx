"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, ChevronRight, ChevronLeft, Calendar as CalIcon, Home,
  Building2, MessageCircle, Sparkles, Crown, Phone, Clock, ArrowRight
} from "lucide-react";
import { SERVICES } from "@/data/content";
import { SITE } from "@/lib/site";
import { waLink } from "@/lib/cn";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const STEPS = ["Service", "Location", "Date & Time", "Your Details", "Confirmation"];

const TIME_SLOTS = ["9 – 11 AM", "11 AM – 1 PM", "1 – 3 PM", "3 – 5 PM", "5 – 7 PM"];

function nextDays(n: number) {
  const out: { date: Date; label: string; dayLabel: string }[] = [];
  const start = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    out.push({
      date: d,
      label: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      dayLabel: d.toLocaleDateString("en-IN", { weekday: "short" }),
    });
  }
  return out;
}

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [bridalMode, setBridalMode] = useState(false);
  const [data, setData] = useState({
    serviceCategory: "",
    serviceItem: "",
    location: "parlour",
    address: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
    bridal: { weddingDate: "", occasion: "Wedding", people: "1" },
  });
  const [confirmed, setConfirmed] = useState(false);

  const days = useMemo(() => nextDays(21), []);
  const availableItems =
    SERVICES.find((s) => s.id === data.serviceCategory)?.items ?? [];
  const availablePackages =
    SERVICES.find((s) => s.id === data.serviceCategory)?.extras ?? [];

  const canNext = useMemo(() => {
    if (step === 0) return !!data.serviceItem;
    if (step === 1) return data.location === "parlour" || (data.location === "home" && data.address.length > 5);
    if (step === 2) return !!data.date && !!data.time;
    if (step === 3) return data.name.length > 1 && /^\+?\d[\d\s-]{7,}$/.test(data.phone);
    return true;
  }, [step, data]);

  const submit = () => {
    setConfirmed(true);
    const msg = `Hi Manasi! I'd like to book:\n\n• Service: ${data.serviceItem}\n• Location: ${data.location === "parlour" ? "Parlour" : `Home (${data.address})`}\n• Date: ${data.date}\n• Time: ${data.time}\n• Name: ${data.name}\n• Phone: ${data.phone}\n• Notes: ${data.notes || "—"}\n\nPlease confirm. Thank you!`;
    setTimeout(() => window.open(waLink(msg), "_blank"), 600);
  };

  return (
    <>
      <PageHero
        eyebrow="Reserve Your Glow"
        title="Book an Appointment"
        subtitle="Pick a service, choose your slot, and we'll handle the rest. Confirmation within 30 minutes."
        breadcrumbs={[{ label: "Book Now" }]}
      />

      <section className="py-10 md:py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mode toggle */}
          <div className="mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="inline-flex p-1 rounded-full bg-rose-50 self-start">
              <button
                onClick={() => setBridalMode(false)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  !bridalMode ? "bg-plum text-cream" : "text-ink-700"
                }`}
              >
                Regular Booking
              </button>
              <button
                onClick={() => setBridalMode(true)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                  bridalMode ? "bg-plum text-cream" : "text-ink-700"
                }`}
              >
                <Crown className="h-3.5 w-3.5" />
                Bridal Inquiry
              </button>
            </div>
            <a
              href={waLink("Hi Manasi, I'd like to book a beauty appointment.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Quick WhatsApp Booking
            </a>
          </div>

          {bridalMode ? (
            <BridalInquiryForm />
          ) : (
            <div className="bg-white rounded-brand-lg shadow-card border border-rose-100 overflow-hidden">
              {/* Stepper */}
              <div className="px-5 md:px-8 pt-6 pb-2 border-b border-rose-100">
                <div className="flex items-center justify-between gap-1">
                  {STEPS.map((s, i) => {
                    const done = i < step;
                    const active = i === step;
                    return (
                      <div key={s} className="flex-1 flex items-center">
                        <div className="flex flex-col items-center text-center min-w-0">
                          <span
                            className={`h-8 w-8 rounded-full inline-flex items-center justify-center text-xs font-medium transition-colors ${
                              done ? "bg-rose text-cream" : active ? "bg-plum text-cream" : "bg-rose-50 text-ink-500"
                            }`}
                          >
                            {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                          </span>
                          <span className={`mt-1.5 text-[10px] md:text-xs truncate w-full ${active ? "text-plum font-medium" : "text-ink-500"}`}>
                            {s}
                          </span>
                        </div>
                        {i < STEPS.length - 1 && (
                          <div className={`h-0.5 flex-1 mx-1 md:mx-2 rounded-full ${done ? "bg-rose" : "bg-rose-100"}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 md:p-8 min-h-[420px]">
                <AnimatePresence mode="wait">
                  {confirmed ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="h-16 w-16 mx-auto rounded-full bg-rose-100 inline-flex items-center justify-center mb-4">
                        <Check className="h-8 w-8 text-plum" strokeWidth={3} />
                      </div>
                      <h3 className="font-playfair text-2xl md:text-3xl text-plum font-semibold">
                        Your request is in!
                      </h3>
                      <p className="mt-2 text-ink-500 max-w-md mx-auto">
                        We'll WhatsApp you within 30 minutes to confirm your slot. Keep an eye on{" "}
                        <span className="text-plum font-medium">{data.phone}</span>.
                      </p>
                      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                          onClick={() => { setConfirmed(false); setStep(0); setData({
                            serviceCategory: "", serviceItem: "", location: "parlour",
                            address: "", date: "", time: "", name: "", phone: "", email: "", notes: "",
                            bridal: { weddingDate: "", occasion: "Wedding", people: "1" },
                          }); }}
                          className="h-11 px-5 rounded-full bg-plum text-cream text-sm font-medium hover:bg-plum-600"
                        >
                          Book Another
                        </button>
                        <Link href="/" className="h-11 px-5 rounded-full border border-rose-200 text-plum text-sm font-medium inline-flex items-center justify-center hover:bg-rose-50">
                          Back to Home
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {step === 0 && (
                        <div>
                          <h3 className="font-playfair text-xl md:text-2xl text-plum font-semibold mb-1">
                            Choose your service
                          </h3>
                          <p className="text-sm text-ink-500 mb-5">Pick a category, then a specific service.</p>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                            {SERVICES.map((s) => (
                              <button
                                key={s.id}
                                onClick={() => setData({ ...data, serviceCategory: s.id, serviceItem: "" })}
                                className={`px-3 py-2.5 rounded-brand text-sm font-medium border transition-all ${
                                  data.serviceCategory === s.id
                                    ? "bg-plum text-cream border-plum"
                                    : "bg-cream border-rose-100 text-ink-700 hover:border-rose"
                                }`}
                              >
                                {s.label}
                              </button>
                            ))}
                          </div>

                          {data.serviceCategory && availablePackages.length > 0 && (
                            <div className="mb-4">
                              <p className="text-xs text-ink-500 uppercase tracking-wider mb-2">Packages</p>
                              <div className="grid sm:grid-cols-3 gap-2">
                                {availablePackages.map((p) => (
                                  <button
                                    key={p.id}
                                    onClick={() => setData({ ...data, serviceItem: p.name })}
                                    className={`text-left p-3 rounded-brand border transition-all ${
                                      data.serviceItem === p.name
                                        ? "border-plum bg-rose-50"
                                        : "border-rose-100 hover:border-rose"
                                    }`}
                                  >
                                    <div className="font-medium text-plum text-sm">{p.name}</div>
                                    <div className="text-xs text-ink-500 mt-0.5">{p.price}</div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {data.serviceCategory && availableItems.length > 0 && (
                            <div>
                              <p className="text-xs text-ink-500 uppercase tracking-wider mb-2">Individual services</p>
                              <div className="grid sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                                {availableItems.map((item) => {
                                  const name = item.split(" — ")[0];
                                  return (
                                    <button
                                      key={name}
                                      onClick={() => setData({ ...data, serviceItem: name })}
                                      className={`text-left p-3 rounded-brand border transition-all ${
                                        data.serviceItem === name
                                          ? "border-plum bg-rose-50"
                                          : "border-rose-100 hover:border-rose"
                                      }`}
                                    >
                                      <div className="font-medium text-plum text-sm">{name}</div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {step === 1 && (
                        <div>
                          <h3 className="font-playfair text-xl md:text-2xl text-plum font-semibold mb-1">
                            Where would you like your service?
                          </h3>
                          <p className="text-sm text-ink-500 mb-5">Home service available across Pune.</p>

                          <div className="grid sm:grid-cols-2 gap-3 mb-5">
                            {[
                              { id: "parlour", Icon: Building2, title: "Visit our Parlour", desc: SITE.address },
                              { id: "home", Icon: Home, title: "Home Service", desc: "We come to you, fully equipped." },
                            ].map(({ id, Icon, title, desc }) => (
                              <button
                                key={id}
                                onClick={() => setData({ ...data, location: id })}
                                className={`text-left p-5 rounded-brand-lg border-2 transition-all ${
                                  data.location === id
                                    ? "border-plum bg-rose-50"
                                    : "border-rose-100 hover:border-rose"
                                }`}
                              >
                                <Icon className={`h-6 w-6 mb-2 ${data.location === id ? "text-plum" : "text-rose"}`} />
                                <div className="font-playfair text-lg text-plum font-semibold">{title}</div>
                                <div className="text-xs text-ink-500 mt-1">{desc}</div>
                              </button>
                            ))}
                          </div>

                          {data.location === "home" && (
                            <div>
                              <label className="text-sm font-medium text-plum">Full address</label>
                              <textarea
                                value={data.address}
                                onChange={(e) => setData({ ...data, address: e.target.value })}
                                rows={3}
                                placeholder="House / flat no., building, street, area, pincode"
                                className="mt-2 w-full p-3 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900 placeholder:text-ink-500"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {step === 2 && (
                        <div>
                          <h3 className="font-playfair text-xl md:text-2xl text-plum font-semibold mb-1">
                            Pick a date & time
                          </h3>
                          <p className="text-sm text-ink-500 mb-5">Available slots shown in rose gold.</p>

                          <div className="mb-5">
                            <p className="text-xs text-ink-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                              <CalIcon className="h-3 w-3" /> Date
                            </p>
                            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
                              {days.map((d) => (
                                <button
                                  key={d.label}
                                  onClick={() => setData({ ...data, date: d.label })}
                                  className={`shrink-0 w-16 py-3 rounded-brand text-center border transition-all ${
                                    data.date === d.label
                                      ? "bg-plum text-cream border-plum"
                                      : "bg-cream border-rose-100 hover:border-rose"
                                  }`}
                                >
                                  <div className="text-[10px] uppercase tracking-wider opacity-80">{d.dayLabel}</div>
                                  <div className="text-sm font-medium mt-0.5">{d.label}</div>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-ink-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                              <Clock className="h-3 w-3" /> Time slot
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                              {TIME_SLOTS.map((t) => (
                                <button
                                  key={t}
                                  onClick={() => setData({ ...data, time: t })}
                                  className={`py-2.5 rounded-brand text-sm font-medium border transition-all ${
                                    data.time === t
                                      ? "bg-plum text-cream border-plum"
                                      : "bg-cream border-rose-100 hover:border-rose"
                                  }`}
                                >
                                  {t}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {step === 3 && (
                        <div>
                          <h3 className="font-playfair text-xl md:text-2xl text-plum font-semibold mb-1">
                            Your details
                          </h3>
                          <p className="text-sm text-ink-500 mb-5">We'll use these to confirm your slot.</p>

                          <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Full name" value={data.name} onChange={(v) => setData({ ...data, name: v })} placeholder="Your name" required />
                            <Field label="Phone" value={data.phone} onChange={(v) => setData({ ...data, phone: v })} placeholder="+91 98765 43210" type="tel" required />
                            <Field label="Email (optional)" value={data.email} onChange={(v) => setData({ ...data, email: v })} placeholder="you@example.com" type="email" />
                            <div className="sm:col-span-2">
                              <label className="text-sm font-medium text-plum">Special requests / notes</label>
                              <textarea
                                value={data.notes}
                                onChange={(e) => setData({ ...data, notes: e.target.value })}
                                rows={3}
                                placeholder="Allergies, preferences, anything we should know..."
                                className="mt-1.5 w-full p-3 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900 placeholder:text-ink-500"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {step === 4 && (
                        <div>
                          <h3 className="font-playfair text-xl md:text-2xl text-plum font-semibold mb-1">
                            Review & confirm
                          </h3>
                          <p className="text-sm text-ink-500 mb-5">Looks good? We'll confirm in 30 minutes.</p>

                          <div className="rounded-brand-lg bg-soft-card border border-rose-100 p-5 space-y-3 text-sm">
                            <Row k="Service" v={data.serviceItem} />
                            <Row k="Location" v={data.location === "parlour" ? "Our Parlour" : `Home — ${data.address}`} />
                            <Row k="Date" v={data.date} />
                            <Row k="Time" v={data.time} />
                            <Row k="Name" v={data.name} />
                            <Row k="Phone" v={data.phone} />
                            {data.notes && <Row k="Notes" v={data.notes} />}
                          </div>

                          <p className="mt-4 text-xs text-ink-500 text-center">
                            By confirming, you agree to our 24-hour cancellation policy.
                            No advance payment required.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer nav */}
              {!confirmed && (
                <div className="px-5 md:px-8 py-5 border-t border-rose-100 flex items-center justify-between gap-3 bg-cream-50">
                  <button
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full text-sm font-medium text-plum disabled:opacity-40 disabled:cursor-not-allowed hover:bg-rose-50"
                  >
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                  {step < 4 ? (
                    <button
                      onClick={() => canNext && setStep((s) => s + 1)}
                      disabled={!canNext}
                      className="inline-flex items-center gap-1.5 h-11 px-6 rounded-full bg-plum text-cream text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-plum-600"
                    >
                      Continue <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={submit}
                      className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-rose text-cream text-sm font-medium hover:bg-plum"
                    >
                      Confirm My Appointment
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Help row */}
          <Reveal>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-ink-500">
              <span>Need help deciding?</span>
              <a
                href={`tel:${SITE.phone}`}
                className="inline-flex items-center gap-1.5 text-plum font-medium hover:text-rose"
              >
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
              <span>·</span>
              <a
                href={waLink("Hi Manasi, I need help choosing a service.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-green-700 font-medium hover:text-green-600"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label, value, onChange, placeholder, type = "text", required,
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; required?: boolean;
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
        placeholder={placeholder}
        className="mt-1.5 w-full h-11 px-3.5 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900 placeholder:text-ink-500"
      />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-ink-500 text-xs uppercase tracking-wider shrink-0">{k}</span>
      <span className="text-plum text-right font-medium">{v}</span>
    </div>
  );
}

function BridalInquiryForm() {
  const [data, setData] = useState({ name: "", phone: "", email: "", weddingDate: "", occasion: "Wedding", people: "1", notes: "" });
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Manasi, I'm interested in a bridal package.\n\n• Name: ${data.name}\n• Phone: ${data.phone}\n• Wedding date: ${data.weddingDate || "TBD"}\n• Occasion: ${data.occasion}\n• People needing makeup: ${data.people}\n• Notes: ${data.notes}`;
    window.open(waLink(msg), "_blank");
    setDone(true);
  };

  if (done) {
    return (
      <div className="bg-white rounded-brand-lg shadow-card border border-rose-100 p-10 text-center">
        <div className="h-16 w-16 mx-auto rounded-full bg-rose-100 inline-flex items-center justify-center mb-4">
          <Sparkles className="h-8 w-8 text-plum" />
        </div>
        <h3 className="font-playfair text-2xl md:text-3xl text-plum font-semibold">
          Thank you, beautiful!
        </h3>
        <p className="mt-2 text-ink-500 max-w-md mx-auto">
          We've sent your bridal inquiry to Manasi on WhatsApp. You'll receive a detailed quote and consultation invite within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-brand-lg shadow-card border border-rose-100 p-6 md:p-10">
      <div className="flex items-center gap-2 mb-2">
        <Crown className="h-5 w-5 text-rose" />
        <span className="text-rose text-xs tracking-[0.3em] uppercase font-medium">Bridal Inquiry</span>
      </div>
      <h3 className="font-playfair text-2xl md:text-3xl text-plum font-semibold mb-2">
        Let's design your dream bridal look
      </h3>
      <p className="text-ink-500 mb-6 text-sm">
        Tell us a little about your big day, and Manasi will personally reach out with a custom quote.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Your name" required value={data.name} onChange={(v) => setData({ ...data, name: v })} placeholder="Bride / family member" />
        <Field label="Phone" required value={data.phone} onChange={(v) => setData({ ...data, phone: v })} placeholder="+91 98765 43210" type="tel" />
        <Field label="Email" value={data.email} onChange={(v) => setData({ ...data, email: v })} placeholder="you@example.com" type="email" />
        <Field label="Wedding date" value={data.weddingDate} onChange={(v) => setData({ ...data, weddingDate: v })} placeholder="DD / MM / YYYY" />
        <div>
          <label className="text-sm font-medium text-plum">Occasion</label>
          <select
            value={data.occasion}
            onChange={(e) => setData({ ...data, occasion: e.target.value })}
            className="mt-1.5 w-full h-11 px-3.5 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900"
          >
            {["Wedding","Engagement","Reception","Sangeet","Mehendi","Other"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <Field label="People needing makeup" value={data.people} onChange={(v) => setData({ ...data, people: v })} placeholder="1" />
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-plum">Anything else?</label>
          <textarea
            value={data.notes}
            onChange={(e) => setData({ ...data, notes: e.target.value })}
            rows={3}
            placeholder="Venue, themes, references..."
            className="mt-1.5 w-full p-3 rounded-brand bg-cream-50 border border-rose-100 focus:border-rose outline-none text-ink-900 placeholder:text-ink-500"
          />
        </div>
      </div>

      <button
        type="submit"
        className="group mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-plum text-cream font-medium hover:bg-plum-600 transition-colors"
      >
        <Crown className="h-4 w-4" />
        Send Bridal Inquiry
        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </form>
  );
}
