import Link from "next/link";
import { Instagram, Facebook, Youtube, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE, NAV } from "@/lib/site";
import { waLink } from "@/lib/cn";
import Logo from "./Logo";

const SERVICE_LINKS = [
  { label: "Bridal Packages", href: "/services#bridal" },
  { label: "Hair Services", href: "/services#hair" },
  { label: "Skin & Facials", href: "/services#skin" },
  { label: "Makeup", href: "/services#makeup" },
  { label: "Nail Care", href: "/services#nails" },
  { label: "Mehendi", href: "/services#mehendi" },
  { label: "Waxing & Threading", href: "/services#wax" },
  { label: "Body Massage", href: "/services#body" },
];

export default function Footer() {
  return (
    <footer className="bg-plum text-cream-50 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 22%, #F4B8C1 0, transparent 30%), radial-gradient(circle at 82% 78%, #C9956C 0, transparent 35%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo className="h-12 w-12" />
              <div>
                <div className="font-playfair text-2xl font-semibold text-cream">
                  Manasi
                </div>
                <div className="text-xs tracking-[0.3em] text-rose-200 uppercase">
                  Beauty Services
                </div>
              </div>
            </div>
            <p className="mt-5 font-vibes text-2xl text-blush">
              {SITE.tagline}
            </p>
            <p className="mt-3 text-sm text-cream-200/80 leading-relaxed max-w-sm">
              Expert beauty services at our parlour or your doorstep in {SITE.city}.
              Trusted by 500+ happy women.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
                { Icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
                { Icon: Youtube, href: SITE.social.youtube, label: "YouTube" },
                { Icon: MessageCircle, href: waLink(SITE.waMessage), label: "WhatsApp" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="h-10 w-10 rounded-full border border-cream-200/30 inline-flex items-center justify-center hover:bg-rose hover:border-rose transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-playfair text-lg text-cream mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-cream-200/80 hover:text-rose-200 transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-playfair text-lg text-cream mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-cream-200/80 hover:text-rose-200 transition-colors"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-playfair text-lg text-cream mb-4">Visit Us</h4>
            <ul className="space-y-3 text-sm text-cream-200/85">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-rose shrink-0" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-rose shrink-0" />
                <a href={`tel:${SITE.phone}`} className="hover:text-rose-200">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="h-4 w-4 mt-0.5 text-rose shrink-0" />
                <a
                  href={waLink(SITE.waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-rose-200"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-rose shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-rose-200 break-all">
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-rose shrink-0" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Map embed */}
        <div className="mt-12 rounded-brand-lg overflow-hidden border border-cream-200/15">
          <iframe
            title="Manasi Beauty Services location map"
            src="https://www.google.com/maps?q=Baner+Road+Pune&output=embed"
            loading="lazy"
            className="w-full h-56 md:h-64 grayscale-[20%] contrast-110"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-10 pt-6 border-t border-cream-200/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream-200/60">
          <p>© {new Date().getFullYear()} {SITE.name}. Crafted with care in {SITE.city}.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-cream">Privacy</Link>
            <Link href="/terms" className="hover:text-cream">Terms</Link>
            <Link href="/contact" className="hover:text-cream">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
