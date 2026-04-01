import { Container } from "@/components/ui/container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-line bg-brand-ivory pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 soft-grid opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(183,138,57,0.16),_transparent_28%)]" />
      <Container className="relative z-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">{eyebrow}</p>
          <h1 className="mt-5 font-heading text-5xl leading-[0.95] text-brand-ink sm:text-6xl">{title}</h1>
          <p className="mt-6 text-base leading-8 text-brand-muted sm:text-lg">{description}</p>
        </div>
      </Container>
    </section>
  );
}
