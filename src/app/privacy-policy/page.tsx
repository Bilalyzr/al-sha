import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy (India DPDP Aligned)",
  description: `Privacy policy for ${BUSINESS.name}, explaining how callback, WhatsApp, and fault photo inquiries are handled respectfully under India DPDP principles.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-14 lg:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="font-display heading-section text-white">Privacy Policy</h1>
          <p className="text-slate-300 text-base">
            How we handle your contact details when you book an electrician in Salem.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white border border-[#DCDAD3] rounded-[4px] p-6 sm:p-8 space-y-6 text-base text-[#334155] leading-relaxed divide-y divide-[#E2E8F0]">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              1. Information You Share With Us
            </h2>
            <p>
              When you request a callback through {BUSINESS.name}, we only ask for your name,
              mobile number, Salem locality, service needed, and any optional notes or switchboard
              photos you choose to share.
            </p>
          </section>

          <section className="space-y-2 pt-5">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              2. We Never Sell or Share Your Number
            </h2>
            <p>
              Your phone number and address are never sold, rented, or passed to third-party lead
              directories, telemarketers, or outside contractors. Your message goes directly to{" "}
              {BUSINESS.owner} ({BUSINESS.email}).
            </p>
          </section>

          <section className="space-y-2 pt-5">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              3. Switchboard &amp; Fault Photos
            </h2>
            <p>
              Any photo you upload is used strictly to understand your electrical fault or DB box
              layout before we visit your home.
            </p>
          </section>

          <section className="space-y-2 pt-5">
            <h2 className="font-display text-lg font-bold text-[#07111E]">
              4. Requesting Deletion
            </h2>
            <p>
              Under India&apos;s Digital Personal Data Protection (DPDP) principles, you can ask us
              to delete or update your inquiry details anytime by emailing{" "}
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
