import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function AboutPreviewSection() {
  return (
    <section className="section-space bg-brand-cream">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white p-3 shadow-[0_24px_80px_rgba(32,24,18,0.08)]">
              <div className="relative h-[440px] overflow-hidden rounded-[1.65rem]">
                <Image src="/uploads/factory-01.jpeg" alt="Dar Wood Design furniture factory interior in Bahrain" fill className="object-cover" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Since 2010</p>
              <h2 className="mt-4 max-w-2xl font-heading text-4xl text-brand-ink sm:text-5xl">A factory story built on measured growth, disciplined detailing, and premium execution.</h2>
              <p className="mt-6 text-base leading-8 text-brand-muted sm:text-lg">
                Dar Wood Design W.L.L. has evolved from a dependable local workshop into a structured manufacturing company serving Bahrain with refined custom interiors and architectural woodwork.
              </p>
              <p className="mt-5 text-base leading-8 text-brand-muted sm:text-lg">
                The company’s growth from 2010 to now has been shaped by better factory planning, stronger production control, and a commitment to craftsmanship that remains visible in every door, kitchen, wardrobe, and joinery package we produce.
              </p>
              <div className="mt-8">
                <ButtonLink href="/about" variant="secondary">
                  Learn More About Us
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

