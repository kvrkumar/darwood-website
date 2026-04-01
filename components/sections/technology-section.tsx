import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps, technologies } from "@/lib/data";

export function TechnologySection() {
  return (
    <section className="section-space bg-brand-cream">
      <SectionHeading
        eyebrow="Factory & Technology"
        title="A more complete production story with process clarity and image support"
        description="The section now combines real factory visuals, process steps, and technology highlights to help visitors understand how quality is maintained across custom manufacturing."
      />
      <Container className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <Reveal>
          <div className="panel-surface overflow-hidden p-3">
            <div className="relative h-[460px] overflow-hidden rounded-[1.65rem]">
              <Image src="/uploads/factory-02.jpeg" alt="Dar Wood Design factory production area and timber stock" fill className="object-cover" />
            </div>
          </div>
        </Reveal>
        <div className="space-y-5">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-brand-line bg-brand-white p-6 shadow-[0_16px_40px_rgba(32,24,18,0.05)]">
                  <h3 className="font-heading text-2xl text-brand-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="panel-surface p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold">Technology Highlights</p>
              <div className="mt-5 space-y-4">
                {technologies.map((item) => (
                  <div key={item} className="rounded-[1.3rem] bg-brand-ivory px-5 py-4 text-sm leading-7 text-brand-muted">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

