import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import BookPage from "./BookPage";

export const metadata: Metadata = {
  title: "Book an Appointment — Manasi Beauty Services Pune",
  description:
    "Book your beauty appointment in Pune in under 60 seconds. Choose a service, location, date and time. Or message us on WhatsApp for instant confirmation.",
  alternates: { canonical: `${SITE.url}/book` },
};

export default function Page() {
  return <BookPage />;
}
