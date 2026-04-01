"use client";

import { company } from "@/lib/data";

export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5"
      >
        WhatsApp Us
      </a>
      <a
        href={`tel:${company.phone.replace(/\s/g, "")}`}
        className="inline-flex items-center justify-center rounded-full border border-brand-line bg-brand-white px-5 py-3 text-sm font-semibold text-brand-ink shadow-[0_16px_40px_rgba(32,24,18,0.12)] transition hover:-translate-y-0.5"
      >
        Call Now
      </a>
    </div>
  );
}
