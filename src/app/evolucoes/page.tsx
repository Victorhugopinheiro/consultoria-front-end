import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EvolutionCard } from "@/components/evolution-card";
import { buttonVariants } from "@/components/ui/button";
import { evolutions } from "@/lib/evolutions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Evoluções | Marcos Correia",
  description:
    "Antes e depois da consultoria de treino com o treinador Marcos Correia.",
};

export default function EvolutionsPage() {
  return (
    <>
      <header className="mx-auto w-full max-w-300 px-4 pt-4 md:px-10">
        <div className="flex items-center justify-between gap-4 rounded-full bg-white py-3 pr-3 pl-6 shadow-lg ring-1 shadow-brand-navy/8 ring-brand-navy/10">
          <Link href="/" aria-label="Marcos Correia, página inicial">
            <Image
              src="/images/banner/logo-marcos-correia.webp"
              alt=""
              width={2880}
              height={452}
              loading="eager"
              sizes="176px"
              className="h-auto w-32 sm:w-44"
            />
          </Link>
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "xl" }),
              "rounded-full px-5 text-sm",
            )}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            <span>
              Voltar
              <span className="sr-only sm:not-sr-only"> para a consultoria</span>
            </span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-300 px-4 pt-12 pb-16 md:px-10 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[60ch] text-center">
          <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-brand-navy lg:text-[2.75rem]">
            Antes e depois da consultoria
          </h1>
          <p className="mt-4 leading-relaxed text-ink/80 lg:text-lg">
            Cada evolução parte de um plano montado para o corpo e a rotina de
            quem treina. O tempo e o resultado variam de pessoa para pessoa.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {evolutions.map((evolution, index) => (
            <li key={evolution.id}>
              <EvolutionCard
                evolution={evolution}
                loading={index < 3 ? "eager" : "lazy"}
                sizes="(min-width: 1200px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
              />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
