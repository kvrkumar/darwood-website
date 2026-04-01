import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function ContactCtaSection() {
  return (
    <section className="section-space bg-brand-white pt-0">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-[linear-gradient(135deg,_rgba(251,248,242,1),_rgba(231,222,206,0.55))] px-6 py-10 shadow-[0_24px_80px_rgba(32,24,18,0.08)] sm:px-10 sm:py-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(183,138,57,0.15),_transparent_28%)]" />
            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Start Your Project</p>
                <h2 className="mt-4 font-heading text-4xl text-brand-ink sm:text-5xl">Bring your villa, hospitality, office, or custom joinery brief to a team that can manufacture it with control and care.</h2>
                <p className="mt-4 text-base leading-8 text-brand-muted">
                  Share your scope, drawings, finish direction, or site requirements and we can help shape a structured manufacturing path from inquiry to delivery.
                </p>
              </div>
              <ButtonLink href="/contact">Contact Our Team</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
