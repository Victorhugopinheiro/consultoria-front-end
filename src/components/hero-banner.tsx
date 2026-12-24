import Image from "next/image";

type HeroBannerProps = {
  /** WhatsApp link of the call to action. Opens in a new tab. */
  ctaHref: string;
};

export function HeroBanner({ ctaHref }: HeroBannerProps) {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-white md:h-svh md:max-h-[100vw] md:min-h-160">
      {/* Mirrored so the ribbon sits behind the coach and the copy stays on the clean side. */}
      <Image
        src="/images/banner/background.webp"
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="-z-10 -scale-x-100 object-cover object-right md:object-center"
      />

      <div className="mx-auto flex w-full flex-1 flex-col pt-8 md:max-w-[min(90rem,165svh)] md:min-h-0 md:px-10 md:pt-12">
        <Image
          src="/images/banner/logo-marcos-correia.webp"
          alt="Marcos Correia"
          width={2880}
          height={452}
          loading="eager"
          sizes="(min-width: 1440px) 1360px, 94vw"
          className="h-auto w-full px-4 md:px-0"
        />

        {/* The negative margin lets the coach's head overlap the lower edge of the logo. */}
        <div className="-mt-[4%] flex flex-1 flex-col md:-mt-[5.5%] md:grid md:min-h-0 md:grid-cols-2">
          <div className="relative mx-auto aspect-5/7 h-[clamp(15rem,calc(100svh-23.5rem),98vw)] md:mx-0 md:aspect-auto md:h-auto">
            <Image
              src="/images/banner/marcos-correia.webp"
              alt="O treinador Marcos Correia, de braços cruzados e jaqueta branca"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 36vw, 70vw"
              className="object-cover object-top md:object-contain md:object-bottom"
            />
          </div>

          <div className="relative flex-1 bg-white px-6 pt-4 pb-10 md:flex-none md:self-center md:bg-transparent md:px-0 md:pt-[15svh] md:pb-0">
            {/* Mobile only: the panel edge repeats the curve that slices the logo. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              className="absolute inset-x-0 bottom-full -mb-px h-[9vw] w-full fill-white md:hidden"
            >
              <path d="M0 3C22 11 42 9 58 5S86 0 100 4V10H0Z" />
            </svg>

            <h1 className="max-w-[17ch] text-[clamp(1.75rem,3.3vw,3.25rem)] leading-[1.2] font-bold tracking-tight text-balance text-ink">
              Um plano de treino que cabe na sua rotina.
            </h1>
            <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-ink/80 md:mt-5 lg:text-lg">
              Treino individual com o treinador Marcos Correia, para quem quer
              começar a treinar ou voltar a evoluir.
            </p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-brand px-8 text-base font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand sm:w-auto md:mt-8"
            >
              Quero treino individual
              <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
