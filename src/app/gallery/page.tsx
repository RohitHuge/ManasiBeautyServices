import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import GalleryPage from "./GalleryPage";

export const metadata: Metadata = {
  title: "Beauty Gallery — Bridal, Hair, Nails, Mehendi Work in Pune",
  description:
    "Browse our portfolio of bridal makeup, hair, facials, nail art, and mehendi work. Real transformations from Manasi Beauty Services, Pune.",
  alternates: { canonical: `${SITE.url}/gallery` },
};

export default function Page() {
  return <GalleryPage />;
}
