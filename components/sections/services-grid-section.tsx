import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/data";
import { LightboxImage } from "@/components/ui/lightbox-image";

export function ServicesGridSection() {
  const servicesGallery = services.map((service) => ({
    src: service.image,
    alt: service.title,
  }));

  return (
    <section className="section-space bg-brand-white">
      <SectionHeading
        eyebrow="What We Manufacture"
        title="A clearer, more premium service presentation for the company’s core offerings"
        description="Each service line is supported by custom production capability, finish discipline, and a project mindset suited to premium residential and commercial spaces."
      />
      <Container className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 70}>
            <article className="group overflow-hidden rounded-[1.9rem] border border-brand-line bg-brand-white transition duration-300 hover:-translate-y-1 hover:border-brand-gold/35 hover:shadow-[0_24px_60px_rgba(32,24,18,0.08)]">
              <div className="relative h-64 overflow-hidden">
                <LightboxImage images={servicesGallery} index={index} wrapperClassName="h-full" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent" />
              </div>
              <div className="p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-ivory font-semibold text-brand-gold shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 font-heading text-3xl text-brand-ink">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-brand-muted">{service.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
