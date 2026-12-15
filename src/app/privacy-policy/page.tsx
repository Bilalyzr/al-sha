import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy (India DPDP Aligned)",
  description: `Privacy policy for ${BUSINESS.name}, explaining how callback, WhatsApp, and fault photo inquiries are handled under India's Digital Personal Data Protection principles.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="font-mono-tech text-xs text-[#F2B705] uppercase tracking-wider">
            DATA PRIVACY // INDIA DPDP ALIGNED
          </span>
          <h1 className="font-display heading-section text-white">Privacy Policy</h1>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-6 text-sm text-[#475569] leading-relaxed divide-y divide-[#E2E8F0]">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              1. Purpose of Data Collection
            </h2>
            <p>
              {BUSINESS.name} (led by {BUSINESS.owner}) collects only the minimum contact details
              needed to respond to your electrical service request in Salem: your name, 10-digit
              mobile number, locality, service category, and any optional symptom notes or
              switchboard/DB photos you choose to attach.
            </p>
          </section>

          <section className="space-y-2 pt-5">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              2. No Third-Party Lead Selling
            </h2>
            <p>
              Your phone number and address are never sold, rented, or shared with third-party
              lead aggregators, marketing brokers, or unrelated contractors. Inquiries are routed
              directly to {BUSINESS.owner} ({BUSINESS.email}).
            </p>
          </section>

          <section className="space-y-2 pt-5">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              3. Uploaded Fault Photos
            </h2>
            <p>
              Images uploaded via our contact form are used solely for electrical pre-diagnosis and
              material estimation before your site visit.
            </p>
          </section>

          <section className="space-y-2 pt-5">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              4. Data Deletion &amp; Contact
            </h2>
            <p>
              In accordance with India&apos;s Digital Personal Data Protection (DPDP) principles,
              you may request correction or deletion of your inquiry details at any time by
              emailing{" "}
              <a href={BUSINESS.emailHref} className="text-[#07111E] font-medium underline">
                {BUSINESS.email}
              </a>{" "}
              or calling{" "}
              <a
                href={BUSINESS.phoneHref}
                className="font-mono-tech text-[#07111E] font-medium underline"
              >
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
