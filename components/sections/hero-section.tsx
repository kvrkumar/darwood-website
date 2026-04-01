import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { company, stats } from "@/lib/data";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-brand-line bg-brand-ivory pt-28 pb-16 sm:pt-40 sm:pb-24">
      <div className="absolute inset-0 soft-grid opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(183,138,57,0.16),_transparent_32%)]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brand-gold sm:text-xs sm:tracking-[0.35em]">Premium Furniture Manufacturing in Bahrain</p>
              <h1 className="mt-5 font-heading text-[2.9rem] leading-[0.94] text-brand-ink sm:mt-6 sm:text-6xl lg:text-7xl">
                Custom doors, refined joinery, and premium interiors shaped by real factory capability.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-brand-muted sm:mt-6 sm:text-lg sm:leading-8">
                {company.name} delivers architectural woodwork, kitchens, wardrobes, hospitality fit-out elements, and bespoke furniture with a disciplined process built around craftsmanship, finish control, and dependable delivery.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
                <ButtonLink href="/projects" className="justify-center sm:justify-start">View Projects</ButtonLink>
                <ButtonLink href="/contact" variant="secondary" className="justify-center sm:justify-start">
                  Request Consultation
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="panel-surface relative overflow-hidden p-2.5 sm:p-3">
                <div className="relative h-[360px] overflow-hidden rounded-[1.35rem] sm:h-[520px] sm:rounded-[1.6rem]">
                  <Image src="/uploads/project-lobby-01.jpeg" alt="Luxury hospitality lobby and lounge project by Dar Wood Design W.L.L." fill priority className="object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.03),_rgba(32,24,18,0.18))]" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75 sm:text-xs sm:tracking-[0.28em]">Featured Hospitality Scope</p>
                    <p className="mt-2 font-heading text-2xl sm:text-4xl">Lobby, lounge, and guest-facing joinery with warm material depth</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="panel-surface overflow-hidden p-2.5 sm:p-3">
                  <div className="relative h-[180px] overflow-hidden rounded-[1.25rem] sm:h-[220px] sm:rounded-[1.45rem]">
                    <Image src="/uploads/service-door-03.jpeg" alt="Architectural wood door by Dar Wood Design W.L.L." fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 sm:text-xs sm:tracking-[0.22em]">Door Systems</p>
                    </div>
                  </div>
                </div>

                <div className="panel-surface overflow-hidden p-2.5 sm:p-3">
                  <div className="relative h-[150px] overflow-hidden rounded-[1.25rem] bg-brand-ink sm:h-[180px] sm:rounded-[1.45rem]">
                    <Image src="/uploads/factory-01.jpeg" alt="Dar Wood Design factory production floor in Bahrain" fill className="object-cover opacity-80" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(32,24,18,0.18),_rgba(32,24,18,0.62))]" />
                    <div className="absolute inset-0 flex flex-col justify-end p-4 text-white sm:p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70 sm:text-xs sm:tracking-[0.28em]">Factory Growth</p>
                      <p className="mt-2 font-heading text-2xl sm:text-3xl">2010 to now</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 sm:gap-4">
                  {stats.slice(0, 2).map((item) => (
                    <div key={item.label} className="rounded-[1.3rem] border border-brand-line bg-brand-white p-4 shadow-[0_16px_40px_rgba(32,24,18,0.05)] sm:rounded-[1.5rem] sm:p-5">
                      <p className="font-heading text-[1.9rem] text-brand-ink sm:text-3xl">{item.value}</p>
                      <p className="mt-2 text-sm leading-6 text-brand-muted">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
