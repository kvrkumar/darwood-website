import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { history, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Dar Wood Design W.L.L., its history since 2010, and its growth into a premium furniture manufacturing partner in Bahrain.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About The Factory"
        title="A brighter, more established corporate profile for the brand"
        description="This updated presentation highlights the company’s journey from 2010 to today with clearer storytelling, cleaner structure, and a more premium visual language."
      />

      <section className="section-space bg-brand-white">
        <Container className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <Reveal key={item.label} delay={index * 70}>
              <div className="panel-surface p-7">
                <p className="font-heading text-5xl text-brand-ink">{item.value}</p>
                <p className="mt-3 text-sm leading-7 text-brand-muted">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="section-space bg-brand-cream">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <Reveal>
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white p-3 shadow-[0_20px_60px_rgba(32,24,18,0.08)]">
                <div className="relative h-[420px] overflow-hidden rounded-[1.6rem]">
                  <Image src="/uploads/factory-01.jpeg" alt="Dar Wood Design workshop and manufacturing environment" fill className="object-cover" />
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white p-3 shadow-[0_20px_60px_rgba(32,24,18,0.08)]">
                <div className="relative h-[280px] overflow-hidden rounded-[1.6rem]">
                  <Image src="/uploads/factory-02.jpeg" alt="Dar Wood Design production floor and timber stock" fill className="object-cover" />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-5">
            {history.map((item, index) => (
              <Reveal key={item.year} delay={index * 90}>
                <article className="panel-surface p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">{item.year}</p>
                  <h2 className="mt-3 font-heading text-3xl text-brand-ink">{item.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-brand-muted">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
