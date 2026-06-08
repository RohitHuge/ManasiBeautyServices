import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import AboutPage from "./AboutPage";

export const metadata: Metadata = {
  title: "About Manasi Beauty Services — Our Story, Team & Values",
  description:
    "Meet Manasi and the team behind Pune's trusted beauty destination. 10+ years of artistry, certified beauticians, and a passion for making every woman feel beautiful.",
  alternates: { canonical: `${SITE.url}/about` },
};

export default function Page() {
  return <AboutPage />;
}
