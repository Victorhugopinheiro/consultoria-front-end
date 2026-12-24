import { AboutSection } from "@/components/about-section";
import { EvolutionsSection } from "@/components/evolutions-section";
import { FaqSection } from "@/components/faq-section";
import { FeaturesSection } from "@/components/features-section";
import { HeroBanner } from "@/components/hero-banner";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { TeamSection } from "@/components/team-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const personalTrainingUrl = getWhatsAppUrl(
  "Olá, Marcos! Vim pelo site e quero treinar com você: tenho interesse no treino individual (personal), com você conduzindo os treinos. Pode me passar mais informações?",
);

const consultancyUrl = getWhatsAppUrl(
  "Olá, Marcos! Vim pelo site e tenho interesse na consultoria, com treino montado para a minha rotina e o seu acompanhamento. Pode me explicar como funciona?",
);

export default function Home() {
  return (
    <main>
      <HeroBanner ctaHref={personalTrainingUrl} />
      <FeaturesSection />
      <AboutSection ctaHref={consultancyUrl} />
      <TeamSection ctaHref="#contato" />
      <HowItWorksSection ctaHref="#planos" />
      <EvolutionsSection />
      <TestimonialsSection />
      <FaqSection />
    </main>
  );
}
