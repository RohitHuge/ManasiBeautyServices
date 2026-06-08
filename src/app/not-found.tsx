import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-cream px-4 pt-24">
      <div className="text-center max-w-md">
        <p className="font-vibes text-7xl text-rose">oops</p>
        <h1 className="mt-2 font-playfair text-5xl md:text-6xl text-plum font-semibold">404</h1>
        <p className="mt-4 text-ink-700">
          The page you're looking for has wandered off — maybe to a bridal chair.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-plum text-cream font-medium hover:bg-plum-600"
          >
            <Home className="h-4 w-4" /> Back Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border-2 border-plum/20 text-plum font-medium hover:border-plum hover:bg-plum hover:text-cream"
          >
            <ArrowLeft className="h-4 w-4" /> Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
