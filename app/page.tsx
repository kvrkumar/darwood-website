import { AboutPreviewSection } from "@/components/sections/about-preview-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { FeaturedCaseStudySection } from "@/components/sections/featured-case-study-section";
import { FeaturedShowcaseSection } from "@/components/sections/featured-showcase-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ImageRibbonSection } from "@/components/sections/image-ribbon-section";
import { MaterialsShowcaseSection } from "@/components/sections/materials-showcase-section";
import { ProjectsGallerySection } from "@/components/sections/projects-gallery-section";
import { ServicesGridSection } from "@/components/sections/services-grid-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedShowcaseSection />
      <ImageRibbonSection />
      <FeaturedCaseStudySection />
      <MaterialsShowcaseSection />
      <AboutPreviewSection />
      <ServicesGridSection />
      <WhyChooseUsSection />
      <ProjectsGallerySection />
      <TestimonialsSection />
      <TechnologySection />
      <ContactCtaSection />
    </>
  );
}
