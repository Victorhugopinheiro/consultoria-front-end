import type { ReactNode } from "react";

type FeatureCardProps = {
  /** Decorative line icon. It inherits the disc's color and size. */
  icon: ReactNode;
  title: string;
  description: string;
  /** "highlight" inverts the card. Use it on one card per group. */
  variant?: "default" | "highlight";
};

const variantStyles = {
  default: {
    card: "bg-white ring-1 ring-brand-navy/10",
    disc: "bg-brand-navy text-white",
    title: "text-brand",
    description: "text-ink/80",
  },
  highlight: {
    card: "bg-brand-navy",
    disc: "bg-brand-sky text-brand-navy",
    title: "text-white",
    description: "text-white/85",
  },
} as const;

/**
 * Fills the height of its parent, so cards in the same grid row match.
 * The icon sits beside the text on phones and above it from 480px up.
 */
export function FeatureCard({
  icon,
  title,
  description,
  variant = "default",
}: FeatureCardProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={`flex h-full gap-4 rounded-lg p-5 shadow-lg shadow-brand-navy/8 min-[30rem]:flex-col min-[30rem]:gap-5 xl:p-7 ${styles.card}`}
    >
      <div
        aria-hidden="true"
        className={`flex size-14 shrink-0 items-center justify-center rounded-full min-[30rem]:size-18 [&>svg]:size-7 min-[30rem]:[&>svg]:size-9 ${styles.disc}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <h3
          className={`text-lg leading-tight font-bold text-balance wrap-break-word xl:text-2xl xl:leading-tight ${styles.title}`}
        >
          {title}
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed xl:mt-3 xl:text-base xl:leading-relaxed ${styles.description}`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
