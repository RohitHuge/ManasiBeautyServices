"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, MessageCircle, Sparkles } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { cn, waLink } from "@/lib/cn";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-cream/95 backdrop-blur-md shadow-soft border-b border-rose-100"
            : "bg-cream/80 backdrop-blur-sm"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2 group" aria-label="Home">
              <Logo className="h-9 w-9 md:h-11 md:w-11" />
              <div className="flex flex-col leading-none">
                <span className="font-playfair text-lg md:text-xl text-plum font-semibold">
                  Manasi
                </span>
                <span className="text-[10px] md:text-xs tracking-[0.25em] text-rose uppercase">
                  Beauty
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-7">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-ink-700 hover:text-plum transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${SITE.phone}`}
                aria-label="Call us"
                className="hidden sm:inline-flex items-center justify-center h-10 w-10 rounded-full bg-rose-50 text-plum hover:bg-rose hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={waLink(SITE.waMessage)}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp us"
                className="hidden sm:inline-flex items-center justify-center h-10 w-10 rounded-full bg-green-50 text-green-700 hover:bg-green-500 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <Link
                href="/book"
                className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-plum text-cream text-sm font-medium hover:bg-plum-600 transition-colors shadow-soft"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Book Now
              </Link>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-plum text-cream"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-plum-700/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-[82%] max-w-sm bg-cream shadow-2xl transition-transform duration-500 ease-out",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-5 border-b border-rose-100">
            <div className="flex items-center gap-2">
              <Logo className="h-9 w-9" />
              <span className="font-playfair text-xl text-plum font-semibold">Manasi Beauty</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="h-10 w-10 rounded-full bg-rose-50 text-plum inline-flex items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="p-6 flex flex-col gap-1">
            {NAV.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3.5 rounded-brand text-base font-medium text-ink-700 hover:bg-rose-50 hover:text-plum transition-colors"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-6 pt-6 border-t border-rose-100 flex flex-col gap-3">
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="w-full text-center px-5 py-3.5 rounded-full bg-plum text-cream font-medium"
              >
                Book Appointment
              </Link>
              <a
                href={waLink(SITE.waMessage)}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center px-5 py-3.5 rounded-full border border-green-500 text-green-700 font-medium"
              >
                WhatsApp Us
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
