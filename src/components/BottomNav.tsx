"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sparkles, Image as ImageIcon, CalendarCheck, Phone } from "lucide-react";
import { BOTTOM_NAV } from "@/lib/site";
import { cn } from "@/lib/cn";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Sparkles,
  Image: ImageIcon,
  CalendarCheck,
  Phone,
};

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-cream/95 backdrop-blur-lg border-t border-rose-100 shadow-soft"
    >
      <ul className="grid grid-cols-5">
        {BOTTOM_NAV.map((item) => {
          const Icon = ICONS[item.icon] ?? Sparkles;
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 py-2.5 min-h-[56px] text-[10px] font-medium transition-colors",
                  active ? "text-plum" : "text-ink-500 hover:text-plum"
                )}
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={cn(
                    "h-9 w-9 rounded-full inline-flex items-center justify-center transition-all",
                    active ? "bg-plum text-cream scale-110" : "bg-rose-50"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
