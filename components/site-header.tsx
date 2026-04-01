"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, navigation } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cn("transition duration-300", scrolled ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100")}>
        <div className="border-b border-brand-line bg-brand-ivory/92 backdrop-blur-md">
          <Container>
            <div className="flex items-center justify-between gap-3 py-2 text-[10px] uppercase tracking-[0.2em] text-brand-muted sm:py-3 sm:text-[11px] sm:tracking-[0.24em]">
              <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                <span>Kingdom of Bahrain</span>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="transition hover:text-brand-ink">
                  {company.phone}
                </a>
              </div>
              <div className="hidden sm:flex sm:items-center sm:gap-6">
                <a href={`mailto:${company.email}`} className="transition hover:text-brand-ink">
                  {company.email}
                </a>
                <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="transition hover:text-brand-ink">
                  WhatsApp Consultation
                </a>
              </div>
              <a href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="transition hover:text-brand-ink sm:hidden">
                WhatsApp
              </a>
            </div>
          </Container>
        </div>
      </div>

      <div
        className={cn(
          "transition duration-300",
          scrolled ? "border-b border-brand-line bg-brand-white/92 backdrop-blur-xl shadow-[0_16px_40px_rgba(32,24,18,0.06)]" : "bg-transparent",
        )}
      >
        <Container>
          <div className="flex items-center justify-between py-3 sm:py-4">
            <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-4">
              <div className="relative h-12 w-[132px] shrink-0 sm:h-16 sm:w-[190px]">
                <Image src="/company-logo.png" alt="Dar Wood Design W.L.L. logo" fill priority className="object-contain object-left" sizes="190px" />
              </div>
              <div className="hidden sm:block">
                <p className="font-heading text-2xl leading-none text-brand-ink">Dar Wood Design</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.34em] text-brand-muted">W.L.L.</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-2 rounded-full border border-brand-line bg-brand-white/86 p-2 shadow-[0_14px_30px_rgba(32,24,18,0.06)] lg:flex">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm uppercase tracking-[0.18em] transition",
                    pathname === item.href ? "bg-brand-gold text-white" : "text-brand-muted hover:bg-brand-ivory hover:text-brand-ink",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:block">
              <ButtonLink href="/contact">Request Consultation</ButtonLink>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-brand-white text-brand-ink shadow-sm lg:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span className="space-y-1.5">
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>

          {menuOpen && (
            <div className="mb-4 rounded-[1.5rem] border border-brand-line bg-brand-white p-4 shadow-[0_20px_60px_rgba(32,24,18,0.08)] lg:hidden">
              <nav className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm uppercase tracking-[0.18em] transition",
                      pathname === item.href ? "bg-brand-gold text-white" : "text-brand-muted hover:bg-brand-ivory hover:text-brand-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4">
                <ButtonLink href="/contact" className="w-full justify-center">
                  Request Consultation
                </ButtonLink>
              </div>
            </div>
          )}
        </Container>
      </div>
    </header>
  );
}
