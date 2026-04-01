import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function FeaturedCaseStudySection() {
  return (
    <section className="section-space bg-brand-white pt-0">
      <Container>
        <Reveal>
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="panel-surface overflow-hidden p-2.5 sm:p-3">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-[1.35rem] sm:min-h-[520px] sm:rounded-[1.65rem]">
                <Image src="/uploads/project-hospitality-01.jpeg" alt="Premium hospitality dining and joinery project by Dar Wood Design" fill className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(32,24,18,0.04),_rgba(32,24,18,0.44))]" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75 sm:text-xs sm:tracking-[0.32em]">Featured Case Study</p>
                  <h2 className="mt-4 font-heading text-3xl sm:text-5xl">Hospitality spaces with warm joinery, quiet detailing, and guest-facing elegance.</h2>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:gap-6">
              <div className="panel-surface p-6 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Project Story</p>
                <h3 className="mt-4 font-heading text-3xl text-brand-ink sm:text-5xl">A better homepage showcase for real built work.</h3>
                <p className="mt-5 text-[15px] leading-7 text-brand-muted sm:text-base sm:leading-8">
                  Dar Wood Design W.L.L. works across hospitality lounges, guest rooms, bathroom vanities, architectural doors, and integrated furniture packages with a finish language that feels warm, calm, and premium.
                </p>
                <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
                  <div className="rounded-[1.35rem] border border-brand-line bg-brand-ivory p-4 sm:rounded-[1.5rem] sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Sector</p>
                    <p className="mt-3 font-heading text-xl text-brand-ink sm:text-2xl">Hospitality</p>
                  </div>
                  <div className="rounded-[1.35rem] border border-brand-line bg-brand-ivory p-4 sm:rounded-[1.5rem] sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Scope</p>
                    <p className="mt-3 font-heading text-xl text-brand-ink sm:text-2xl">Joinery + Furniture</p>
                  </div>
                  <div className="rounded-[1.35rem] border border-brand-line bg-brand-ivory p-4 sm:rounded-[1.5rem] sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Finish</p>
                    <p className="mt-3 font-heading text-xl text-brand-ink sm:text-2xl">Warm + Refined</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                <div className="panel-surface overflow-hidden p-2.5 sm:p-3">
                  <div className="relative h-[190px] overflow-hidden rounded-[1.25rem] sm:h-[220px] sm:rounded-[1.45rem]">
                    <Image src="/uploads/project-bedroom-01.jpeg" alt="Guest room furniture and joinery by Dar Wood Design" fill className="object-cover" />
                  </div>
                </div>
                <div className="panel-surface overflow-hidden p-2.5 sm:p-3">
                  <div className="relative h-[190px] overflow-hidden rounded-[1.25rem] sm:h-[220px] sm:rounded-[1.45rem]">
                    <Image src="/uploads/project-bathroom-01.jpeg" alt="Bathroom vanity and mirror detailing by Dar Wood Design" fill className="object-cover" />
                  </div>
                </div>
              </div>

              <div>
                <ButtonLink href="/projects" variant="secondary" className="justify-center sm:justify-start">
                  View Full Project Portfolio
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
