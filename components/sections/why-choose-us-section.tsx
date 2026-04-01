import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { reasons } from "@/lib/data";

export function WhyChooseUsSection() {
  return (
    <section className="section-space bg-brand-cream">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="A more advanced corporate presentation built around trust, process, and quality"
        description="The brand now communicates with more clarity and confidence, while the production story remains centered on craftsmanship, innovation, and reliable delivery."
      />
      <Container className="mt-12 grid gap-6 lg:grid-cols-2">
        {reasons.map((reason, index) => (
          <Reveal key={reason.title} delay={index * 90}>
            <article className="panel-surface p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold">0{index + 1}</p>
              <h3 className="mt-4 font-heading text-3xl text-brand-ink">{reason.title}</h3>
              <p className="mt-4 text-sm leading-7 text-brand-muted">{reason.description}</p>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
