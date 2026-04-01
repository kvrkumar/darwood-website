import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { LightboxImage } from "@/components/ui/lightbox-image";
import { homepageGallery } from "@/lib/data";

export function ImageRibbonSection() {
  const curatedImages = homepageGallery.slice(0, 4);
  const galleryItems = homepageGallery.map((image, index) => ({
    src: image,
    alt: `Dar Wood Design showcase image ${index + 1}`,
  }));

  return (
    <section className="section-space bg-brand-cream py-14 sm:py-16">
      <Container>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Project Highlights</p>
              <h2 className="mt-4 font-heading text-4xl text-brand-ink sm:text-5xl">A cleaner image section that lets the work speak more clearly.</h2>
              <p className="mt-5 text-base leading-8 text-brand-muted">
                These selected images focus on hospitality, guest rooms, bathrooms, and crafted wood details without adding unnecessary motion or repetition.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {curatedImages.map((image, index) => (
                <div
                  key={image}
                  className={index === 0 ? "sm:translate-y-6" : index === 3 ? "sm:-translate-y-6" : ""}
                >
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-line bg-brand-white shadow-[0_16px_40px_rgba(32,24,18,0.06)]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <LightboxImage images={galleryItems} index={index} wrapperClassName="h-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

