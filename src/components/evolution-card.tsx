import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Evolution } from "@/lib/evolutions";

type EvolutionCardProps = {
  evolution: Evolution;
  /** Rendered width of the card, for the image `sizes` attribute. */
  sizes: string;
  /** Use "eager" for cards visible when the page opens. */
  loading?: "lazy" | "eager";
};

export function EvolutionCard({
  evolution,
  sizes,
  loading = "lazy",
}: EvolutionCardProps) {
  const { image, name, duration, illustrative } = evolution;

  return (
    <Card className="h-full bg-muted ring-0">
      <Image
        src={image}
        alt={`Antes e depois${name ? ` de ${name}` : ""}: ${duration} de diferença entre as duas fotos${illustrative ? " (imagem ilustrativa)" : ""}`}
        width={1000}
        height={1123}
        sizes={sizes}
        loading={loading}
        className="h-auto w-full"
      />
      <CardHeader>
        <CardTitle className="font-semibold">
          {name ?? (illustrative ? "Exemplo de evolução" : "Aluno da consultoria")}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Badge>{duration}</Badge>
        {illustrative && <Badge variant="outline">Imagem ilustrativa</Badge>}
      </CardContent>
    </Card>
  );
}
