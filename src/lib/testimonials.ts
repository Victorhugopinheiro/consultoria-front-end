export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  /** Year the student joined, e.g. "2024". */
  since: string;
  /** Invented text, not from a real student. Shows the "Exemplo" label. */
  sample?: boolean;
};

// TODO: placeholders in brackets. Replace them with quotes that real students
// wrote and allowed the site to publish.
export const testimonials: Testimonial[] = [
  {
    id: "testimonial-01",
    quote:
      "[Depoimento do aluno: como era a rotina antes da consultoria e o que mudou no treino.]",
    author: "[Nome do aluno]",
    since: "[ano]",
  },
  {
    id: "testimonial-02",
    quote:
      "[Depoimento do aluno: como é o contato com o Marcos e os ajustes no plano durante a semana.]",
    author: "[Nome do aluno]",
    since: "[ano]",
  },
  {
    id: "testimonial-03",
    quote:
      "[Depoimento do aluno: como o treino e a alimentação com a Giulia funcionam juntos.]",
    author: "[Nome do aluno]",
    since: "[ano]",
  },
  {
    id: "testimonial-04",
    quote:
      "[Depoimento do aluno: qual resultado foi mais importante e em quanto tempo apareceu.]",
    author: "[Nome do aluno]",
    since: "[ano]",
  },
];
