import Image from "next/image";

type AboutSectionProps = {
  /** WhatsApp link of the call to action. Opens in a new tab. */
  ctaHref: string;
};

const highlights = [
  "Escuta, autonomia no treino e flexibilidade",
  "Treinos personalizados para o seu nível",
  "Respeito ao seu trabalho, vida social e limites",
];

export function AboutSection({ ctaHref }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="mx-auto grid w-full max-w-300 items-center gap-10 px-4 pb-16 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:px-10 lg:gap-20 lg:pb-24"
    >
      {/* The blue shape is part of the photo, which has a pure white background:
          keep this section on white. */}
      <Image
        src="/images/about/marcos-correia-sobre.webp"
        alt="O treinador Marcos Correia sorrindo, com uma mão na cintura e a outra aberta"
        width={1200}
        height={1766}
        sizes="(min-width: 1200px) 473px, (min-width: 768px) 42vw, 384px"
        className="mx-auto h-auto w-full max-w-96 md:max-w-none"
      />

      <div>
        <p className="inline-flex rounded-full border border-brand-royal px-5 py-2 text-xs text-brand-royal uppercase sm:text-sm">
          Quem é o treinador Marcos
        </p>
        <h2
          id="about-heading"
          className="mt-5 text-3xl leading-[1.15] font-bold tracking-tight text-balance text-brand-navy lg:text-[2.75rem]"
        >
          Treino que se adapta à sua vida
        </h2>

        <div className="mt-5 max-w-[62ch] space-y-3 leading-relaxed text-ink/80 [&_strong]:font-semibold [&_strong]:text-ink">
          <p>
            Sou <strong>Marcos Correia</strong>, treinador, e trabalho com{" "}
            <strong>
              treino individualizado para quem quer começar ou voltar a evoluir
            </strong>
            .
          </p>
          <p>
            Antes de montar o seu plano, entendo seu objetivo, seu nível e como
            é a sua semana. Depois, acompanho de perto e ajusto o treino
            conforme você evolui.
          </p>
        </div>

        <div className="mt-7 w-full rounded-md bg-brand-sky/15 p-5 sm:w-fit lg:pr-9">
          <h3 className="text-xl leading-tight font-bold text-brand-royal lg:text-2xl">
            O que você vai encontrar aqui:
          </h3>
          <ul className="mt-4 flex flex-col items-start gap-3">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-3xl border border-brand-royal px-5 py-2 text-sm text-brand-royal"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 max-w-[62ch] leading-relaxed text-ink/80 [&_strong]:font-semibold [&_strong]:text-ink">
          Aqui, você <strong>não vai encontrar treinos radicais</strong> que não
          funcionam na vida real. Vai encontrar um{" "}
          <strong>plano montado para o seu corpo e a sua rotina.</strong>
        </p>

        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-md bg-brand px-8 text-base font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand sm:w-auto"
        >
          Quero a consultoria
          <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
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
        </a>
      </div>
    </section>
  );
}
