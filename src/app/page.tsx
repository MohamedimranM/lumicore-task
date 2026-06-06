import { HeroSection } from "@/components/sections/home/HeroSection";
import { Navbar } from "@/components/layouts/Navbar";
import { OurInterior } from "@/components/sections/home/OurInterior";
import {VillaInteriorSection} from "@/components/sections/home/NewSection";
import { GallerySection } from "@/components/sections/home/GalleyImage";
import { WhyIdealFactory } from "@/components/sections/home/WhyIdealFactory";
import { TestimonialsSection } from "@/components/sections/home/Testimonails";
import { ContactSection } from "@/components/sections/home/Contact";
import { Footer } from "@/components/layouts/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black">
      <HeroSection />
      <Navbar />
      <OurInterior />
      <VillaInteriorSection />
      <GallerySection />
      <WhyIdealFactory />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
