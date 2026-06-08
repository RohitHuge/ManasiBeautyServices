import { cn } from "@/lib/cn";

export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("flex-shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="roseGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8C19B" />
          <stop offset="50%" stopColor="#C9956C" />
          <stop offset="100%" stopColor="#8E5F3A" />
        </linearGradient>
        <linearGradient id="plumGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#68265C" />
          <stop offset="100%" stopColor="#2A0E25" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#plumGrad)" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="url(#roseGold)" strokeWidth="1.2" opacity="0.7" />
      {/* Stylized M with a petal flourish */}
      <path
        d="M16 46 L16 22 L24 22 L32 32 L40 22 L48 22 L48 46"
        fill="none"
        stroke="url(#roseGold)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="14" r="2.4" fill="#F4B8C1" />
      <path
        d="M32 18 Q28 22 32 26 Q36 22 32 18 Z"
        fill="#F4B8C1"
        opacity="0.85"
      />
    </svg>
  );
}
