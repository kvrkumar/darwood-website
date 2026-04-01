import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the privacy policy for Dar Wood Design W.L.L. and how inquiry details are handled through this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="A simple privacy notice for website visitors and inquiry submissions"
        description="This page explains what information may be shared when visitors contact Dar Wood Design W.L.L. through the website and how that information is used."
      />

      <section className="section-space bg-brand-white pt-10">
        <Container className="max-w-4xl space-y-8">
          <section className="panel-surface p-8 sm:p-10">
            <h2 className="font-heading text-3xl text-brand-ink">Information You Share</h2>
            <p className="mt-4 text-sm leading-8 text-brand-muted">
              When you contact us through this website, you may choose to share your name, phone number, email address, project location, and project details. This information is only used to review your inquiry and respond to you about possible services or project discussions.
            </p>
          </section>

          <section className="panel-surface p-8 sm:p-10">
            <h2 className="font-heading text-3xl text-brand-ink">How We Use Inquiry Details</h2>
            <p className="mt-4 text-sm leading-8 text-brand-muted">
              Inquiry information is used for business communication, quotation discussions, project follow-up, and internal review of customer requirements. We do not intentionally collect unnecessary personal information through this website.
            </p>
          </section>

          <section className="panel-surface p-8 sm:p-10">
            <h2 className="font-heading text-3xl text-brand-ink">Third-Party Services</h2>
            <p className="mt-4 text-sm leading-8 text-brand-muted">
              This website may use third-party hosting, email, or communication services to operate normally. If you click external links such as WhatsApp, email, maps, or social/contact tools, those services may handle your data according to their own privacy policies.
            </p>
          </section>

          <section className="panel-surface p-8 sm:p-10">
            <h2 className="font-heading text-3xl text-brand-ink">Images and Project Material</h2>
            <p className="mt-4 text-sm leading-8 text-brand-muted">
              Project images, branding, and portfolio content displayed on this website are presented for business and portfolio communication. If any content requires correction, update, or removal, please contact us directly.
            </p>
          </section>

          <section className="panel-surface p-8 sm:p-10">
            <h2 className="font-heading text-3xl text-brand-ink">Contact</h2>
            <p className="mt-4 text-sm leading-8 text-brand-muted">
              If you have any questions about this privacy notice or would like to request an update to information you previously shared with us, please contact Dar Wood Design W.L.L. through the details listed on the contact page.
            </p>
          </section>
        </Container>
      </section>
    </>
  );
}
