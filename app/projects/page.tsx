import type { Metadata } from "next";
import Image from "next/image";
import { ProjectsFilterGrid } from "@/components/sections/projects-filter-grid";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Projects",
  description: "View project sectors and showcase work from Dar Wood Design W.L.L. across residential, commercial, and hospitality spaces.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="A stronger portfolio presentation for hospitality, residential, and architectural woodwork"
        description="This project page now focuses on real visual credibility, premium layout structure, and a clearer presentation of the sectors, materials, and built outcomes delivered by the factory."
      />

      <section className="bg-brand-white py-10 sm:py-14">
        <Container>
          <div className="overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_24px_80px_rgba(32,24,18,0.08)]">
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[420px] overflow-hidden">
                <Image src="/uploads/project-lobby-01.jpeg" alt="Featured hospitality project by Dar Wood Design W.L.L." fill className="object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(32,24,18,0.06),_rgba(32,24,18,0.44))]" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/75">Featured Portfolio Story</p>
                  <h2 className="mt-4 font-heading text-4xl sm:text-5xl">Hospitality interiors shaped through warm materials and guest-focused detailing</h2>
                </div>
              </div>

              <div className="bg-brand-ivory p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Case Study Focus</p>
                <h3 className="mt-4 font-heading text-4xl text-brand-ink">Premium hospitality joinery and interior execution.</h3>
                <p className="mt-5 text-base leading-8 text-brand-muted">
                  The portfolio opens with a hospitality-led story showing how the factory supports lounges, guest rooms, bathroom vanities, architectural doors, and supporting joinery packages with a consistent premium finish language.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.5rem] border border-brand-line bg-brand-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Sector</p>
                    <p className="mt-3 font-heading text-2xl text-brand-ink">Hospitality</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-brand-line bg-brand-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Scope</p>
                    <p className="mt-3 font-heading text-2xl text-brand-ink">Joinery + Furniture</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-brand-line bg-brand-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">Language</p>
                    <p className="mt-3 font-heading text-2xl text-brand-ink">Warm + Refined</p>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-brand-line">
                    <Image src="/uploads/project-hospitality-01.jpeg" alt="Hospitality dining area with Dar Wood Design joinery" fill className="object-cover" />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-brand-line">
                    <Image src="/uploads/project-bedroom-01.jpeg" alt="Guest room furniture package by Dar Wood Design" fill className="object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ProjectsFilterGrid />
    </>
  );
}
