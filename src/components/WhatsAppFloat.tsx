"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { SITE } from "@/lib/site";
import { waLink, cn } from "@/lib/cn";

export default function WhatsAppFloat() {
  const [showTip, setShowTip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-30 flex flex-col items-end gap-2">
      {showTip && !dismissed && (
        <div className="relative bg-cream border border-rose-100 rounded-brand shadow-card px-4 py-3 max-w-[260px] animate-float-up">
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss"
            className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full inline-flex items-center justify-center hover:bg-rose-50 text-ink-500"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <p className="text-sm font-medium text-plum">Need help booking?</p>
          <p className="text-xs text-ink-500 mt-0.5">Chat with us on WhatsApp — replies in 5 mins.</p>
        </div>
      )}
      <a
        href={waLink(SITE.waMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className={cn(
          "h-14 w-14 md:h-16 md:w-16 rounded-full bg-green-500 text-white inline-flex items-center justify-center shadow-2xl",
          "animate-pulse-wa hover:scale-105 transition-transform"
        )}
      >
        <MessageCircle className="h-7 w-7 md:h-8 md:w-8" />
      </a>
    </div>
  );
}
