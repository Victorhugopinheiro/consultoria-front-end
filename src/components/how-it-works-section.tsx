import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HowItWorksSectionProps = {
  /** Destination of the call to action, e.g. the plans section id. */
  ctaHref: string;
};

const steps = [
  {
    title: "Você me conta tudo",
    description:
      "Inicialmente você responde um questionário completo com questões pessoais, objetivos e sua rotina.",
  },
  {
    title: "Treino e dieta personalizados",
    description:
      "Tudo o que você precisa pra chegar no seu objetivo de um jeito que faz sentido pro seu CORPO e pra sua ROTINA. Junto, eu GRAVO um vídeo só pra você, falando do SEU caso e da SUA estratégia.",
  },
  {
    title: "Acompanhamento",
    description:
      "Quinzenalmente eu vou MEDIR seus RESULTADOS e ajustar o que precisa. Fico DISPONÍVEL TODOS OS DIAS pra responder suas DÚVIDAS. Tudo direto comigo e com a Giulia.",
  },
  {
    title: "Tudo no meu App",
    description:
      "Tudo é feito pelo MEU APLICATIVO que é super fácil de mexer com várias funções que vão FACILITAR seu dia a dia. Por exemplo: vídeo de todos os exercícios, trocas equivalentes na dieta e muito mais!",
  },
];

const journey = [
  "Você responde o questionário",
  "a Giulia define a estratégia da sua dieta",
  "monto o seu treino",
  "gravo um vídeo só pra você, explicando tudo",
  "acompanho sua evolução a cada 15 dias.",
];

export function HowItWorksSection({ ctaHref }: HowItWorksSectionProps) {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-it-works-heading"
      className="mx-auto w-full max-w-300 px-4 pb-16 md:px-10 lg:pb-24"
    >
      <h2
        id="how-it-works-heading"
        className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-brand uppercase lg:text-4xl"
      >
        Como eu trabalho
      </h2>
      <p className="mt-2 text-lg text-ink/80 lg:text-xl">
        O caminho que a gente faz junto
      </p>

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ title, description }, index) => (
          <li key={title} className="rounded-xl bg-muted px-5 py-6">
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-full bg-brand font-bold text-white"
            >
              {index + 1}
            </span>
            <h3 className="mt-4 leading-tight font-bold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              {description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid items-center gap-8 rounded-xl bg-muted p-5 md:grid-cols-[18rem_minmax(0,1fr)] md:p-6 lg:mt-12 lg:gap-10 lg:pr-12">
        {/* TODO: stands in for the video. The play button, the duration and the
            title are part of the picture, so swap it for the real player. */}
        <Image
          src="/images/video/previa-como-funciona.webp"
          alt="Prévia do vídeo “Como funciona a minha consultoria”, de 2 minutos e 25 segundos"
          width={1080}
          height={1920}
          sizes="288px"
          className="mx-auto h-auto w-full max-w-72 rounded-2xl shadow-xl shadow-brand-navy/20"
        />

        <div>
          <h3 className="text-2xl leading-tight font-bold tracking-tight text-balance text-brand-navy lg:text-3xl lg:leading-tight">
            Em 2 minutos eu te explico como funciona a minha consultoria
          </h3>
          <ol className="mt-4 max-w-[52ch] leading-relaxed text-ink/80">
            {journey.map((stage, index) => (
              <li key={stage} className="inline">
                {stage}
                {index < journey.length - 1 && (
                  <>
                    {/* No-break space: keeps the arrow off the start of a line */}
                    {"\u00a0"}
                    <ArrowRight
                      aria-hidden="true"
                      className="mx-0.5 inline size-4 text-brand"
                    />{" "}
                  </>
                )}
              </li>
            ))}
          </ol>
          <a
            href={ctaHref}
            className={cn(
              buttonVariants({ size: "xl" }),
              "mt-7 w-full sm:w-auto sm:min-w-64",
            )}
          >
            Ver os planos
          </a>
        </div>
      </div>
    </section>
  );
}
