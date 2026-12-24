import Image from "next/image";
import { InstagramIcon } from "@/components/instagram-icon";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { getWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from "@/lib/whatsapp";

const whatsAppUrl = getWhatsAppUrl(
  "Olá, Marcos! Vim pelo site e quero saber mais sobre a consultoria de treino.",
);

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/marcoscorreiatreinador/",
    Icon: InstagramIcon,
  },
  { label: "WhatsApp", href: whatsAppUrl, Icon: WhatsAppIcon },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-navy text-white">
      <div className="mx-auto w-full max-w-300 px-4 py-10 md:px-10">
        <div className="flex flex-col items-center gap-7 text-center lg:flex-row lg:text-left">
          {/* The logo is black and blue: the filters turn it white, because the
              black half would disappear on the navy background. */}
          <Image
            src="/images/banner/logo-marcos-correia.webp"
            alt="Marcos Correia"
            width={2880}
            height={452}
            sizes="192px"
            className="h-auto w-48 shrink-0 brightness-0 invert"
          />

          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-white/25 lg:block"
          />

          <ul className="flex gap-3.5">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (abre em nova aba)`}
                  className="flex size-11 items-center justify-center rounded-full bg-brand transition-colors hover:bg-brand-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-white/25 lg:block"
          />

          <p className="text-sm leading-relaxed font-semibold text-balance">
            © Marcos Correia. Todos os direitos reservados.
            <br />
            CREF 131098-G/SP
          </p>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 text-center text-sm leading-relaxed text-white/70">
          <p>Consultoria de treino online e presencial</p>
          <p>
            WhatsApp:{" "}
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold whitespace-nowrap text-white underline underline-offset-3 hover:text-brand-sky focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              {WHATSAPP_DISPLAY_NUMBER}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
