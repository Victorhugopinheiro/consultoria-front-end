import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Marcos Correia | Consultoria de treino",
  description:
    "Consultoria com o treinador Marcos Correia para quem quer começar a treinar ou voltar a evoluir.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The data attribute makes Next.js skip the smooth scroll when the route
    // changes, so it only applies to links to a section of the same page.
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
