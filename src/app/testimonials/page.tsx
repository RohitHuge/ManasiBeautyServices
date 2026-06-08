import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import TestimonialsPage from "./TestimonialsPage";

export const metadata: Metadata = {
  title: "Client Testimonials & Reviews — Manasi Beauty Services Pune",
  description:
    "Read 300+ verified reviews from our happy clients. 4.9/5 rating on Google. See why Pune trusts Manasi Beauty Services for bridal, hair, skin & nails.",
  alternates: { canonical: `${SITE.url}/testimonials` },
};

export default function Page() {
  return <TestimonialsPage />;
}
