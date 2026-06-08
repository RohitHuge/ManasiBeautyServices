import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import ServicesSnapshot from "@/components/home/ServicesSnapshot";
import WhyChoose from "@/components/home/WhyChoose";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedService from "@/components/home/FeaturedService";
import Testimonials from "@/components/home/Testimonials";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import BlogTeaser from "@/components/home/BlogTeaser";
import BookingCTA from "@/components/home/BookingCTA";
import Faq from "@/components/home/Faq";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesSnapshot />
      <WhyChoose />
      <HowItWorks />
      <FeaturedService />
      <Testimonials />
      <GalleryTeaser />
      <BlogTeaser />
      <Faq />
      <BookingCTA />
    </>
  );
}
