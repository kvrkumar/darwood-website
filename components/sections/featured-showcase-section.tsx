"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { showcaseSlides } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FeaturedShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % showcaseSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = showcaseSlides[activeIndex];

  return (
    <section className="section-space bg-brand-white pt-0">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_24px_80px_rgba(32,24,18,0.08)]">
            <div className="grid gap-0 lg:grid-cols-[1.12fr_0.88fr]">
              <div className="relative min-h-[520px] overflow-hidden bg-brand-ivory">
                <Image src={activeSlide.image} alt={activeSlide.title} fill className="object-cover transition duration-700" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(0,0,0,0.04),_rgba(0,0,0,0.38))]" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/80">Featured Sector</p>
                  <h2 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl">{activeSlide.title}</h2>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">{activeSlide.subtitle}</p>
                </div>
              </div>

              <div className="bg-brand-white p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Key Manufacturing Areas</p>
                <h3 className="mt-4 font-heading text-4xl text-brand-ink">A visual snapshot of the sectors the factory supports.</h3>
                <p className="mt-4 text-base leading-8 text-brand-muted">
                  From hospitality lounges and guest rooms to vanities, doors, and factory-made joinery packages, the company works across multiple categories with a consistent premium finish language.
                </p>

                <div className="mt-8 space-y-4">
                  {showcaseSlides.map((slide, index) => (
                    <button
                      key={slide.title}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-[1.5rem] border px-4 py-4 text-left transition",
                        activeIndex === index
                          ? "border-brand-gold bg-brand-ivory shadow-[0_16px_40px_rgba(32,24,18,0.08)]"
                          : "border-brand-line bg-brand-white hover:border-brand-gold/35 hover:bg-brand-ivory/60",
                      )}
                    >
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[1rem]">
                        <Image src={slide.image} alt={slide.title} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-heading text-2xl text-brand-ink">{slide.title}</p>
                        <p className="mt-1 text-sm leading-6 text-brand-muted">{slide.subtitle}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
