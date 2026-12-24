import { FeaturesSection } from "@/components/features-section";
import { HeroBanner } from "@/components/hero-banner";

export default function Home() {
  return (
    <main>
      <HeroBanner ctaHref="#contato" />
      <FeaturesSection />
    </main>
  );
}
