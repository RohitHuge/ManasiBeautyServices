"use client";

import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";
import Link from "next/link";

export default function OfferBanner() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const seen = typeof window !== "undefined" && localStorage.getItem("offerBannerDismissed");
    if (seen) setDismissed(true);
  }, []);

  const close = () => {
    setDismissed(true);
    localStorage.setItem("offerBannerDismissed", "1");
  };

  if (dismissed) return null;

  return (
    <div className="bg-plum-rose text-cream text-xs sm:text-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2">
        <Sparkles className="h-3.5 w-3.5 hidden sm:inline" />
        <p className="text-center">
          <span className="font-semibold">Navratri Special</span> —{" "}
          <span>20% off all facial packages this week.</span>{" "}
          <Link
            href="/services#skin"
            className="underline underline-offset-2 hover:text-blush font-medium"
          >
            Book Now →
          </Link>
        </p>
        <button
          onClick={close}
          aria-label="Dismiss banner"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full inline-flex items-center justify-center hover:bg-cream/10"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
