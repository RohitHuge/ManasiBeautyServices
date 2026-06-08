import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "Contact Manasi Beauty Services — Parlour in Baner, Pune",
  description:
    "Visit Manasi Beauty Services at Baner Road, Pune, or reach us on phone, WhatsApp, and email. Open 7 days, 9 AM – 8 PM. Book your appointment today.",
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function Page() {
  return <ContactPage />;
}
