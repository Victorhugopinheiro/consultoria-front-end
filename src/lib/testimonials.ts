export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  /** Year the student joined, e.g. "2024". */
  since: string;
  /** Invented text, not from a real student. Shows the "Exemplo" label. */
  sample?: boolean;
};

// TODO: these are samples, not real students. Replace them with quotes that
// real students wrote and allowed the site to publish, and only then drop
// `sample`.
export const testimonials: Testimonial[] = [
  {
    id: "testimonial-01",
    quote:
      "Eu começava a treinar e parava toda hora, porque nunca sabia o que fazer na academia. Agora chego com o treino pronto, encaixado nos dias que eu tenho livres.",
    author: "Rafael",
    since: "2024",
    sample: true,
  },
  {
    id: "testimonial-02",
    quote:
      "Quando tenho dúvida em algum exercício, chamo o Marcos e ele me explica. Teve semana corrida no trabalho e ele ajustou o plano para eu não ficar parado.",
    author: "Lucas",
    since: "2025",
    sample: true,
  },
  {
    id: "testimonial-03",
    quote:
      "Gosto que o treino e a dieta conversam entre si. A Giulia montou o plano com comida que eu já gostava, e ficou bem mais fácil manter durante a semana.",
    author: "Bruno",
    since: "2024",
    sample: true,
  },
  {
    id: "testimonial-04",
    quote:
      "Para mim, o mais importante foi criar constância. A cada revisão eu vejo o que melhorou e o que precisa mudar, e isso me anima a continuar.",
    author: "Diego",
    since: "2023",
    sample: true,
  },
];
