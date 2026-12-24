import Image from "next/image";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";

type TeamSectionProps = {
  /** Destination of the call to action, e.g. a WhatsApp link or a section id. */
  ctaHref: string;
};

const reasons = [
  "Treino e alimentação com o mesmo objetivo",
  "Cada profissional cuida da sua área",
  "Ajustes combinados conforme você evolui",
];

export function TeamSection({ ctaHref }: TeamSectionProps) {
  return (
    <section
      id="equipe"
      aria-labelledby="team-heading"
      className="mx-auto grid w-full max-w-300 items-center gap-10 px-4 pb-16 md:grid-cols-2 md:px-10 lg:gap-16 lg:pb-24"
    >
      <div>
        <p className="inline-flex rounded-full border border-brand-royal px-5 py-2 text-xs text-brand-royal uppercase sm:text-sm">
          Conheça a nossa equipe
        </p>
        <h2
          id="team-heading"
          className="mt-5 text-3xl leading-[1.15] font-bold tracking-tight text-balance text-brand-navy lg:text-[2.75rem]"
        >
          Treino e nutrição cuidando de você
        </h2>

        <div className="mt-5 max-w-[62ch] space-y-3 leading-relaxed text-ink/80 [&_strong]:font-semibold [&_strong]:text-ink">
          <p>
            Na nossa consultoria, você é acompanhado por dois profissionais. O
            treinador <strong>Marcos Correia</strong> monta o seu treino de
            acordo com o seu nível e a sua rotina.
          </p>
          <p>
            A nutricionista esportiva <strong>Giulia Souza</strong> cuida da sua
            alimentação, com um plano que combina com o seu treino e com o que
            você gosta de comer.
          </p>
        </div>

        <div className="mt-7 w-full rounded-md bg-brand-sky/15 p-5 sm:w-fit lg:pr-9">
          <h3 className="text-xl leading-tight font-bold text-brand-royal lg:text-2xl">
            Por que ter os dois ao seu lado?
          </h3>
          <ul className="mt-4 flex flex-col items-start gap-3">
            {reasons.map((reason) => (
              <li
                key={reason}
                className="rounded-3xl border border-brand-royal px-5 py-2 text-sm text-brand-royal"
              >
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 max-w-[62ch] leading-relaxed text-ink/80 [&_strong]:font-semibold [&_strong]:text-ink">
          Assim, você não precisa juntar sozinho orientações que não conversam
          entre si:{" "}
          <strong>o que você treina e o que você come seguem juntos.</strong>
        </p>

        <SmoothScrollLink
          href={ctaHref}
          className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-md bg-brand px-8 text-base font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand sm:w-auto"
        >
          Falar com a equipe
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0"
          >
            <path d="m9 5 7 7-7 7" />
          </svg>
        </SmoothScrollLink>
      </div>

      {/* The blue shape is part of the photo, which has a pure white background:
          keep this section on white. */}
      <Image
        src="/images/team/equipe-marcos-giulia.webp"
        alt="O treinador Marcos Correia, de jaqueta branca, ao lado da nutricionista Giulia Souza, de jaleco"
        width={1200}
        height={1393}
        sizes="(min-width: 1200px) 528px, (min-width: 768px) 46vw, 448px"
        className="order-first mx-auto h-auto w-full max-w-md md:order-none md:max-w-none"
      />
    </section>
  );
}
