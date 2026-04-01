import type { Metadata } from "next";
import Image from "next/image";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { contactDetails, services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Dar Wood Design W.L.L. in Bahrain for inquiries about custom doors, kitchens, wardrobes, joinery works, and furniture manufacturing.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="A more polished contact experience with corporate clarity and stronger visual support"
        description="The contact page now feels more complete for real clients, consultants, and contractors while leaving room to add your actual project and factory photos later."
      />

      <section className="section-space bg-brand-white">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="space-y-6">
              <div className="panel-surface p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Direct Contact</p>
                <div className="mt-6 space-y-5">
                  {contactDetails.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target={item.title === "Location" || item.title === "WhatsApp" ? "_blank" : undefined}
                      rel={item.title === "Location" || item.title === "WhatsApp" ? "noreferrer" : undefined}
                      className="block rounded-[1.5rem] border border-brand-line bg-brand-ivory p-5 transition hover:border-brand-gold/40 hover:bg-brand-white"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">{item.title}</p>
                      <p className="mt-3 text-base text-brand-ink">{item.value}</p>
                    </a>
                  ))}
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white p-3 shadow-[0_20px_60px_rgba(32,24,18,0.08)]">
                <div className="relative h-[260px] overflow-hidden rounded-[1.6rem]">
                  <Image src="/uploads/contact-lounge-01.jpeg" alt="Dar Wood Design hospitality lounge and consultation environment" fill className="object-cover" />
                </div>
              </div>
              <div className="panel-surface p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Inquiry Focus</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {services.slice(0, 6).map((item) => (
                    <div key={item.title} className="rounded-[1.25rem] border border-brand-line bg-brand-ivory px-4 py-3 text-sm text-brand-muted">
                      {item.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <InquiryForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}

