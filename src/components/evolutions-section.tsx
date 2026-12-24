import Link from "next/link";
import { EvolutionCard } from "@/components/evolution-card";
import { buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { evolutions } from "@/lib/evolutions";
import { cn } from "@/lib/utils";

export function EvolutionsSection() {
  return (
    <section
      id="evolucoes"
      aria-labelledby="evolutions-heading"
      className="mx-auto w-full max-w-300 px-4 pb-16 md:px-10 lg:pb-24"
    >
      <h2
        id="evolutions-heading"
        className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-brand uppercase lg:text-4xl"
      >
        Evoluções dos meus alunos
      </h2>
      <p className="mt-2 text-lg text-ink/80 lg:text-xl">
        O que muda com um plano feito para a sua rotina
      </p>

      <Carousel
        opts={{ align: "start" }}
        aria-labelledby="evolutions-heading"
        className="mt-8"
      >
        <CarouselContent>
          {evolutions.map((evolution) => (
            <CarouselItem
              key={evolution.id}
              className="basis-[82%] sm:basis-[46%] lg:basis-[35%]"
            >
              <EvolutionCard
                evolution={evolution}
                sizes="(min-width: 1200px) 382px, (min-width: 1024px) 33vw, (min-width: 640px) 44vw, 78vw"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          size="icon-xl"
          className="-left-4 shadow-md disabled:opacity-0 md:-left-5"
        />
        <CarouselNext
          size="icon-xl"
          className="-right-4 shadow-md disabled:opacity-0 md:-right-5"
        />
      </Carousel>

      <div className="mt-8 flex justify-center">
        <Link
          href="/evolucoes"
          className={cn(buttonVariants({ size: "xl" }), "w-full sm:w-auto")}
        >
          Ver todas as evoluções
        </Link>
      </div>
    </section>
  );
}
