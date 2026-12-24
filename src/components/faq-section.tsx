import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const questions = [
  {
    id: "inicio",
    question: "Como funciona o início da consultoria?",
    answer:
      "Você responde um questionário completo sobre seus objetivos, seu nível e sua rotina. Com essas respostas, o Marcos monta o seu treino, a nutricionista Giulia define a estratégia da sua dieta e você recebe um vídeo gravado só para você, explicando tudo.",
  },
  {
    id: "frequencia",
    question: "Com que frequência sou acompanhado?",
    answer:
      "A cada 15 dias medimos seus resultados e ajustamos o que for preciso no plano. Entre uma revisão e outra, você pode tirar dúvidas todos os dias, direto com o Marcos e com a Giulia.",
  },
  {
    id: "atletas",
    question: "A consultoria é só para atletas?",
    answer:
      "Não. Ela é para quem quer começar a treinar e também para quem já treina e quer voltar a evoluir. O plano parte do seu nível atual, dos dias que você tem livres e do equipamento disponível, em casa ou na academia.",
  },
  {
    id: "atendimento",
    question: "O atendimento é online ou presencial?",
    answer:
      "Os dois: você escolhe entre o atendimento online e o presencial. No online, tudo fica no aplicativo: seu treino, os vídeos dos exercícios, sua dieta e as trocas equivalentes de alimentos. Para o presencial, chame no WhatsApp e combine o local e os horários.",
  },
  {
    id: "agendamento",
    question: "Como faço para começar?",
    answer:
      "É só chamar no WhatsApp pelo botão desta página. A mensagem já vai pronta: você envia, conta o seu objetivo e recebe a orientação sobre os próximos passos.",
  },
];

const whatsAppUrl = getWhatsAppUrl(
  "Olá, Marcos! Vim pelo site e quero agendar minha consultoria de treino. Pode me explicar os próximos passos?",
);

export function FaqSection() {
  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="faq-heading"
      className="bg-brand py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-300 px-4 md:px-10">
        <h2
          id="faq-heading"
          className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-white uppercase lg:text-4xl"
        >
          Perguntas frequentes
        </h2>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10">
          {/* hiddenUntilFound keeps the closed answers in the HTML, so search
              engines and the browser's page search can reach them. */}
          <Accordion hiddenUntilFound className="gap-1">
            {questions.map(({ id, question, answer }) => (
              <AccordionItem
                key={id}
                value={id}
                className="rounded-md bg-brand-navy text-white not-last:border-b-0"
              >
                <AccordionTrigger className="items-center gap-4 rounded-md px-5 py-4 text-base font-semibold focus-visible:border-white focus-visible:ring-white/60 **:data-[slot=accordion-trigger-icon]:text-white">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 text-base leading-relaxed text-white/80">
                  <p className="max-w-[62ch]">{answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Target of the "#contato" calls to action across the page. */}
          <div
            id="contato"
            className="scroll-mt-8 rounded-3xl border border-white/25 bg-brand-navy p-8 text-white lg:p-12"
          >
            <WhatsAppIcon className="size-14 text-brand-sky" />
            <h3 className="mt-8 text-2xl leading-tight font-bold tracking-tight text-balance lg:text-3xl lg:leading-tight">
              Ainda tem dúvidas?
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-white/80">
              Fale diretamente com a nossa equipe.
            </p>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "xl" }),
                "mt-7 w-full focus-visible:border-white focus-visible:ring-white/60 sm:w-auto",
              )}
            >
              <WhatsAppIcon className="size-5" />
              Agendar consultoria
              <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
