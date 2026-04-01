import { Container } from "@/components/ui/container";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <Container>
      <div className={alignment}>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">{eyebrow}</p>
        <h2 className="mt-4 font-heading text-4xl leading-tight text-brand-ink sm:text-5xl">{title}</h2>
        <p className="mt-5 text-base leading-8 text-brand-muted sm:text-lg">{description}</p>
      </div>
    </Container>
  );
}
