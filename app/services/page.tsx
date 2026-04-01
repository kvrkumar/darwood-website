import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { processSteps, services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Dar Wood Design W.L.L. services including doors, kitchens, wardrobes, joinery works, and custom furniture manufacturing in Bahrain.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="An upgraded service page with stronger corporate hierarchy and cleaner readability"
        description="The service presentation now feels more premium, organized, and client-facing while preserving the company’s technical focus on quality, craftsmanship, and innovation."
      />

      <section className="section-space bg-brand-white">
        <Container className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 70}>
              <article className="overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_20px_60px_rgba(32,24,18,0.07)]">
                <div className="relative h-64 overflow-hidden">
                  <Image src={service.image} alt={service.title} fill className="object-cover" />
                </div>
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">Service {String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-4 font-heading text-3xl text-brand-ink">{service.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-brand-muted">{service.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="section-space bg-brand-cream">
        <Container>
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">How We Work</p>
            <h2 className="mt-4 font-heading text-4xl text-brand-ink sm:text-5xl">A production process built for custom outcomes and dependable delivery</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="panel-surface p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">Step {index + 1}</p>
                  <h3 className="mt-4 font-heading text-2xl text-brand-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-brand-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

