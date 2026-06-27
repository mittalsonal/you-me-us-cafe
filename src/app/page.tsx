import { CafeHighlights } from "@/components/CafeHighlights";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { MenuPreview } from "@/components/MenuPreview";
import { Navbar } from "@/components/Navbar";
import { SpecialOffer } from "@/components/SpecialOffer";
import { StorySection } from "@/components/StorySection";
import { VisitSection } from "@/components/VisitSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CafeHighlights />
        <MenuPreview />
        <StorySection />
        <GallerySection />
        <SpecialOffer />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
