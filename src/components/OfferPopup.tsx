"use client";

import { useEffect, useState } from "react";
import { X, Sparkles, Gift } from "lucide-react";
import { waLink } from "@/lib/cn";

export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const seen = typeof window !== "undefined" && sessionStorage.getItem("offerSeen");
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 5000);
    const onExit = (e: MouseEvent) => {
      if (e.clientY <= 0) setOpen(true);
    };
    document.addEventListener("mouseout", onExit);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mouseout", onExit);
    };
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem("offerSeen", "1");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    const msg = `Hi Manasi, I'd like my 15% first-visit offer. My number is ${phone}.`;
    window.open(waLink(msg), "_blank");
    setSent(true);
    setTimeout(close, 1500);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-plum-700/50 backdrop-blur-sm flex items-end md:items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md bg-cream rounded-brand-lg overflow-hidden shadow-2xl animate-float-up">
        <button
          onClick={close}
          aria-label="Close offer"
          className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-cream/80 backdrop-blur inline-flex items-center justify-center hover:bg-rose-50"
        >
          <X className="h-4 w-4 text-plum" />
        </button>

        <div className="bg-plum-rose p-6 text-center text-cream">
          <div className="inline-flex h-12 w-12 rounded-full bg-cream/20 items-center justify-center mb-3">
            <Gift className="h-6 w-6" />
          </div>
          <h3 className="font-playfair text-2xl md:text-3xl">First Time With Us?</h3>
          <p className="text-cream-100/90 text-sm mt-1">Get 15% off your first beauty service</p>
          <div className="mt-4 inline-flex items-baseline gap-1">
            <span className="font-vibes text-5xl text-blush">15%</span>
            <span className="text-sm">OFF</span>
          </div>
        </div>

        <div className="p-6">
          {sent ? (
            <div className="text-center py-4">
              <Sparkles className="h-8 w-8 text-rose mx-auto mb-2" />
              <p className="font-medium text-plum">Check WhatsApp for your code!</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <p className="text-sm text-ink-700 text-center">
                Drop your number — we'll send the offer on WhatsApp instantly.
              </p>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full h-12 px-4 rounded-brand border border-rose-100 bg-cream-50 text-ink-900 placeholder:text-ink-500 focus:border-rose focus:ring-2 focus:ring-rose-100 outline-none"
                required
              />
              <button
                type="submit"
                className="w-full h-12 rounded-brand bg-plum text-cream font-medium hover:bg-plum-600 transition-colors"
              >
                Get My 15% Off
              </button>
              <p className="text-[11px] text-ink-500 text-center">
                No spam. One message, that's it.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
