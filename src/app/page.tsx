import { AboutSection } from "@/components/about-section";
import { FeaturesSection } from "@/components/features-section";
import { HeroBanner } from "@/components/hero-banner";

export default function Home() {
  return (
    <main>
      <HeroBanner ctaHref="#contato" />
      <FeaturesSection />
      <AboutSection ctaHref="#contato" />
    </main>
  );
}
