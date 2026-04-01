import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { company, navigation, sectors, services } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-line bg-[linear-gradient(180deg,#fbf8f2_0%,#f3ede3_100%)] py-14 sm:py-20">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-brand-line bg-brand-white shadow-[0_28px_80px_rgba(32,24,18,0.08)] sm:rounded-[2.25rem]">
          <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="border-b border-brand-line bg-brand-ivory px-5 py-8 sm:px-10 sm:py-12 lg:border-r lg:border-b-0">
              <div className="relative h-16 w-[210px] sm:h-24 sm:w-[300px]">
                <Image src="/company-logo.png" alt="Dar Wood Design W.L.L. logo" fill className="object-contain object-left" sizes="300px" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold sm:mt-6">Let’s Build Better Interiors</p>
              <h2 className="mt-4 max-w-2xl font-heading text-3xl text-brand-ink sm:text-5xl">Bring your next doors, joinery, furniture, or hospitality project to a team built around quality and control.</h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-brand-muted sm:mt-5 sm:text-base sm:leading-8">{company.description}</p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
                <ButtonLink href="/contact" className="justify-center sm:justify-start">Request Consultation</ButtonLink>
                <ButtonLink href="/projects" variant="secondary" className="justify-center sm:justify-start">
                  View Projects
                </ButtonLink>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
                {sectors.map((sector) => (
                  <span key={sector} className="rounded-full border border-brand-line bg-brand-white px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-brand-muted sm:px-4 sm:text-xs sm:tracking-[0.2em]">
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-5 py-8 sm:px-10 sm:py-12">
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-gold">Navigation</p>
                  <div className="mt-4 flex flex-col gap-3 sm:mt-5">
                    {navigation.map((item) => (
                      <Link key={item.href} href={item.href} className="text-sm text-brand-muted transition hover:text-brand-ink">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-gold">Core Services</p>
                  <div className="mt-4 flex flex-col gap-3 sm:mt-5">
                    {services.slice(0, 5).map((item) => (
                      <span key={item.title} className="text-sm text-brand-muted">
                        {item.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-gold">Contact</p>
                  <div className="mt-4 space-y-3 text-sm text-brand-muted">
                    <p>{company.address}</p>
                    <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="block transition hover:text-brand-ink">
                      {company.phone}
                    </a>
                    <a href={`mailto:${company.email}`} className="block transition hover:text-brand-ink break-all">
                      {company.email}
                    </a>
                    <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="block transition hover:text-brand-ink">
                      WhatsApp Consultation
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-gold">Legal</p>
                  <div className="mt-4 space-y-3 text-sm text-brand-muted">
                    <Link href="/privacy-policy" className="block transition hover:text-brand-ink">
                      Privacy Policy
                    </Link>
                    <p>Public portfolio content should be reviewed and approved before publication.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-brand-line pt-5 text-[10px] uppercase tracking-[0.2em] text-brand-muted sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-6 sm:text-xs sm:tracking-[0.24em]">
          <p>Dar Wood Design W.L.L. Manufactured with precision in Bahrain.</p>
          <p>{new Date().getFullYear()} Dar Wood Design W.L.L.</p>
        </div>
      </Container>
    </footer>
  );
}
