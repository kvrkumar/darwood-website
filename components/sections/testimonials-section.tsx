import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="section-space bg-brand-white">
      <SectionHeading
        eyebrow="Client Confidence"
        title="A stronger trust layer for the corporate presentation"
        description="Short client-style statements help the site feel more established and reassure visitors that the company works with professionalism and finish discipline."
      />
      <Container className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal key={item.author + item.role} delay={index * 80}>
            <article className="panel-surface p-8">
              <p className="font-heading text-5xl leading-none text-brand-gold">“</p>
              <p className="mt-4 text-base leading-8 text-brand-muted">{item.quote}</p>
              <div className="mt-8 border-t border-brand-line pt-5">
                <p className="font-heading text-2xl text-brand-ink">{item.author}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.18em] text-brand-muted">{item.role}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
