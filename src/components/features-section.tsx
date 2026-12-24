import type { ComponentProps } from "react";
import { FeatureCard } from "@/components/feature-card";
import {
  ChatIcon,
  DumbbellIcon,
  HomeGymIcon,
  ProgressIcon,
} from "@/components/training-icons";

const features: ComponentProps<typeof FeatureCard>[] = [
  {
    icon: <DumbbellIcon />,
    title: "Treino individualizado",
    description:
      "Exercícios, séries e cargas definidos pelo seu objetivo, seu nível e os dias que você tem livres.",
  },
  {
    icon: <ChatIcon />,
    title: "Acompanhamento de perto",
    description:
      "Você conta como foi a semana, tira dúvidas de execução e recebe ajustes no plano.",
    variant: "highlight",
  },
  {
    icon: <HomeGymIcon />,
    title: "Em casa ou na academia",
    description:
      "O plano usa o equipamento que você tem, da academia completa a um par de halteres na sala.",
  },
  {
    icon: <ProgressIcon />,
    title: "Evolução medida",
    description:
      "Cargas e medidas comparadas ao longo do tempo para mostrar o que está funcionando.",
  },
];

export function FeaturesSection() {
  return (
    // Overlaps the banner only on tall viewports. On short ones the cards would
    // crowd or cover the banner button.
    <section
      aria-labelledby="features-heading"
      className="relative z-10 mx-auto w-full max-w-360 px-4 pb-16 md:px-10 md:pt-8 lg:pb-24 lg:[@media(min-height:50rem)]:-mt-14 lg:[@media(min-height:50rem)]:pt-0"
    >
      <h2 id="features-heading" className="sr-only">
        Como funciona a consultoria
      </h2>
      <ul className="grid gap-3 min-[30rem]:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {features.map((feature) => (
          <li key={feature.title}>
            <FeatureCard {...feature} />
          </li>
        ))}
      </ul>
    </section>
  );
}
