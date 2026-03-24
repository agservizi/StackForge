import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  HeroSection,
  TechnologiesSection,
  CoursesPreview,
  FeaturesSection,
  RoadmapPreview,
  TestimonialsSection,
  FAQSection,
  CTASection,
} from "@/components/landing/sections";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TechnologiesSection />
        <CoursesPreview />
        <FeaturesSection />
        <RoadmapPreview />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
