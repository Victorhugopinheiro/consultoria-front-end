import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonials } from "@/lib/testimonials";

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="mx-auto w-full max-w-300 px-4 pb-16 md:px-10 lg:pb-24"
    >
      <h2
        id="testimonials-heading"
        className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-brand uppercase lg:text-4xl"
      >
        Depoimentos
      </h2>
      <p className="mt-2 text-lg text-ink/80 lg:text-xl">
        A consultoria contada por quem treina
      </p>

      <Carousel
        opts={{ align: "start" }}
        aria-labelledby="testimonials-heading"
        className="mt-8"
      >
        <CarouselContent>
          {testimonials.map(({ id, quote, author, since, sample }) => (
            <CarouselItem
              key={id}
              className="basis-[88%] sm:basis-[60%] lg:basis-[38%]"
            >
              <Card className="h-full bg-muted px-3 ring-0">
                <CardContent className="flex-1">
                  {sample && (
                    <Badge variant="outline" className="mb-3">
                      Exemplo
                    </Badge>
                  )}
                  <blockquote className="text-base leading-relaxed">
                    “{quote}”
                  </blockquote>
                </CardContent>
                <CardHeader>
                  <CardTitle className="text-sm font-semibold text-brand">
                    {author} · aluno desde {since}
                  </CardTitle>
                </CardHeader>
              </Card>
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
    </section>
  );
}
