import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/data";
import { LightboxImage } from "@/components/ui/lightbox-image";
import { cn } from "@/lib/utils";

export function ProjectsGallerySection() {
  const projectGallery = projects.map((project) => ({
    src: project.image,
    alt: project.title,
  }));

  return (
    <section className="section-space bg-brand-white">
      <SectionHeading
        eyebrow="Selected Projects"
        title="Real project photography presented with stronger hierarchy and a more editorial feel"
        description="The homepage portfolio now gives more space to hospitality, bedrooms, vanities, and lounge environments so visitors understand the company’s built quality faster."
      />
      <Container className="mt-12 grid gap-6 lg:grid-cols-12">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 80}
            className={cn(
              "lg:col-span-6",
              index === 0 ? "lg:col-span-7" : "",
              index === 1 ? "lg:col-span-5" : "",
            )}
          >
            <article className="group overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_20px_60px_rgba(32,24,18,0.07)]">
              <div className={cn("relative overflow-hidden", index === 0 ? "h-[22rem] sm:h-[26rem]" : "h-72 sm:h-80")}>
                <LightboxImage images={projectGallery} index={index} wrapperClassName="h-full" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent" />
                <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/45 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-ink backdrop-blur-sm sm:left-6 sm:top-6 sm:tracking-[0.28em]">
                  {project.category}
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                  <h3 className="font-heading text-2xl sm:text-4xl">{project.title}</h3>
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-sm leading-7 text-brand-muted">{project.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>
      <Container className="mt-10">
        <ButtonLink href="/projects" variant="secondary">
          Explore Project Sectors
        </ButtonLink>
      </Container>
    </section>
  );
}
