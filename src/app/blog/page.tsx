import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import BlogPage from "./BlogPage";

export const metadata: Metadata = {
  title: "Beauty Blog & Tips — Skincare, Bridal, Hair, Nails in Pune",
  description:
    "Beauty tips, bridal guides, skincare routines, hair care, nail trends, and home remedies from the experts at Manasi Beauty Services, Pune.",
  alternates: { canonical: `${SITE.url}/blog` },
};

export default function Page() {
  return <BlogPage />;
}
