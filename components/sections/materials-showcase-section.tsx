import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { materials, trustHighlights } from "@/lib/data";

export function MaterialsShowcaseSection() {
  return (
    <section className="section-space bg-brand-cream pt-0">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_24px_80px_rgba(32,24,18,0.08)]">
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b border-brand-line bg-brand-ivory p-8 sm:p-10 lg:border-r lg:border-b-0">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Materials & Finish Direction</p>
                <h2 className="mt-4 font-heading text-4xl text-brand-ink sm:text-5xl">A richer premium feel comes from materials, not effects alone.</h2>
                <p className="mt-5 text-base leading-8 text-brand-muted">
                  This section gives the site more visual credibility by showing the finish language behind the brand: warm wood, matte surfaces, refined pairings, and reliable hardware choices.
                </p>
                <div className="mt-8 grid gap-3">
                  {trustHighlights.map((item) => (
                    <div key={item} className="rounded-[1.25rem] border border-brand-line bg-brand-white px-4 py-3 text-sm text-brand-muted">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-0 sm:grid-cols-2">
                {materials.map((item, index) => (
                  <div
                    key={item.title}
                    className={[
                      "p-8 sm:p-10",
                      index % 2 === 0 ? "bg-brand-white" : "bg-[#f9f4ec]",
                      index < 2 ? "border-b border-brand-line" : "",
                      index % 2 === 0 ? "sm:border-r sm:border-brand-line" : "",
                    ].join(" ")}
                  >
                    <div className="mb-6 h-20 rounded-[1.5rem] border border-brand-line bg-[linear-gradient(135deg,#6B4C34,#B78A39,#EFE2CF)]" />
                    <h3 className="font-heading text-3xl text-brand-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-brand-muted">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
