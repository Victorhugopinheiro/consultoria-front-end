import { AboutSection } from "@/components/about-section";
import { EvolutionsSection } from "@/components/evolutions-section";
import { FeaturesSection } from "@/components/features-section";
import { HeroBanner } from "@/components/hero-banner";
import { TeamSection } from "@/components/team-section";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function Home() {
  return (
    <main>
      <HeroBanner ctaHref="#contato" />
      <FeaturesSection />
      <AboutSection ctaHref="#contato" />
      <TeamSection ctaHref="#contato" />
      <EvolutionsSection />
      <TestimonialsSection />
    </main>
  );
}
