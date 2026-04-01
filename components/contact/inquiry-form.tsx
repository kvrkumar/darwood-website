"use client";

import { useState } from "react";
import { company, services } from "@/lib/data";

export function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(services[0]?.title ?? "");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Project Inquiry - ${name || "Dar Wood Design Website"}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Location: ${location}`,
        "",
        "Project Details:",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="panel-surface p-8 sm:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">Project Inquiry Form</p>
      <h2 className="mt-4 font-heading text-4xl text-brand-ink">Send a structured project brief</h2>
      <p className="mt-4 text-base leading-8 text-brand-muted">
        This form prepares an email with your project details so your inquiry is clearer and more useful from the first contact.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-brand-ink">Full Name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} required className="w-full rounded-[1.25rem] border border-brand-line bg-brand-ivory px-4 py-3 text-brand-ink outline-none transition focus:border-brand-gold" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-brand-ink">Phone / WhatsApp</span>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} required className="w-full rounded-[1.25rem] border border-brand-line bg-brand-ivory px-4 py-3 text-brand-ink outline-none transition focus:border-brand-gold" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-brand-ink">Required Service</span>
          <select value={service} onChange={(event) => setService(event.target.value)} className="w-full rounded-[1.25rem] border border-brand-line bg-brand-ivory px-4 py-3 text-brand-ink outline-none transition focus:border-brand-gold">
            {services.map((item) => (
              <option key={item.title} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-brand-ink">Project Location</span>
          <input value={location} onChange={(event) => setLocation(event.target.value)} className="w-full rounded-[1.25rem] border border-brand-line bg-brand-ivory px-4 py-3 text-brand-ink outline-none transition focus:border-brand-gold" />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block text-sm font-medium text-brand-ink">Project Details</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          rows={6}
          className="w-full rounded-[1.5rem] border border-brand-line bg-brand-ivory px-4 py-3 text-brand-ink outline-none transition focus:border-brand-gold"
          placeholder="Tell us about doors, kitchens, wardrobes, custom furniture, timeline, finishes, quantity, or drawings available."
        />
      </label>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-7 text-brand-muted">After you click send, your mail app will open with the inquiry already prepared.</p>
        <button type="submit" className="inline-flex items-center justify-center rounded-full border border-brand-gold bg-brand-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:border-brand-ink hover:bg-brand-ink">
          Send Inquiry
        </button>
      </div>
    </form>
  );
}

