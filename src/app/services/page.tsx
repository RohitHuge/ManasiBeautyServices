import type { Metadata } from "next";
import { SERVICES } from "@/data/content";
import { SITE } from "@/lib/site";
import ServicesPage from "./ServicesPage";

export const metadata: Metadata = {
  title: "Beauty Services in Pune — Bridal, Hair, Skin, Nails, Mehendi",
  description:
    "Explore our full menu of beauty services in Pune — bridal packages, hair, facials, makeup, nail art, mehendi, body massage, waxing & threading. Trusted beauticians, safe products.",
  alternates: { canonical: `${SITE.url}/services` },
};

export default function Page() {
  return <ServicesPage services={SERVICES} />;
}
