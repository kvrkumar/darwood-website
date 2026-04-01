"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { portfolioImages, projects } from "@/lib/data";
import { LightboxImage } from "@/components/ui/lightbox-image";

const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
const masonryPatterns = ["sm:col-span-2", "", "", "", "sm:col-span-2", ""];

export function ProjectsFilterGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const filteredProjectImages = filteredProjects.map((project) => ({
    src: project.image,
    alt: project.title,
  }));

  const portfolioGallery = portfolioImages.map((image, index) => ({
    src: image,
    alt: `Dar Wood Design project image ${index + 1}`,
  }));

  return (
    <section className="section-space bg-brand-white pt-4">
      <Container>
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Portfolio Gallery</p>
            <h2 className="mt-4 font-heading text-4xl text-brand-ink sm:text-5xl">Curated projects presented with more space, stronger image hierarchy, and clearer sector filtering.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition",
                  activeCategory === category
                    ? "border-brand-gold bg-brand-gold text-white"
                    : "border-brand-line bg-brand-ivory text-brand-muted hover:border-brand-gold/40 hover:text-brand-ink",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, index) => (
            <Reveal
              key={`${activeCategory}-${project.title}`}
              delay={index * 80}
              className={cn(
                "lg:col-span-6",
                index === 0 && filteredProjects.length > 1 ? "lg:col-span-7" : "",
                index === 1 && filteredProjects.length > 1 ? "lg:col-span-5" : "",
              )}
            >
              <article className="group overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_20px_60px_rgba(32,24,18,0.07)]">
                <div className={cn("relative overflow-hidden", index === 0 ? "h-[22rem] sm:h-[26rem]" : "h-72 sm:h-80")}>
                  <LightboxImage images={filteredProjectImages} index={index} wrapperClassName="h-full" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/45 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-ink backdrop-blur-sm sm:left-6 sm:top-6 sm:tracking-[0.28em]">
                    {project.category}
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                    <h3 className="font-heading text-2xl sm:text-4xl">{project.title}</h3>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-sm leading-7 text-brand-muted">{project.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Expanded Portfolio</p>
            <h2 className="mt-4 font-heading text-4xl text-brand-ink sm:text-5xl">A broader visual library across hospitality interiors, rooms, bathrooms, doors, corridors, and factory production.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {portfolioImages.map((image, index) => (
              <Reveal key={`${image}-${index}`} delay={(index % 6) * 60} className={masonryPatterns[index % masonryPatterns.length]}>
                <div className="group relative overflow-hidden rounded-[1.75rem] border border-brand-line bg-brand-white shadow-[0_16px_40px_rgba(32,24,18,0.06)]">
                  <div className={cn("relative overflow-hidden", index % 5 === 0 ? "aspect-[16/10]" : "aspect-[4/3]")}>
                    <LightboxImage images={portfolioGallery} index={index} wrapperClassName="h-full" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
