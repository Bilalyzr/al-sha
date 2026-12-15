import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/content/guides";
import { BUSINESS } from "@/config/business";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.summary,
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <div className="bg-[#F4F3EF]">
      <section className="bg-[#07111E] blueprint-grid-navy text-white border-b border-white/12 py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono-tech text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link href="/guides" className="hover:text-white">
              Guides
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#F2B705] truncate">{guide.tag}</span>
          </nav>

          <div className="font-mono-tech text-xs text-[#F2B705]">
            {guide.tag} · {guide.readTime}
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
            {guide.title}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">{guide.summary}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="bg-white border border-[#DCDAD3] rounded-[2px] p-6 sm:p-8 space-y-8 divide-y divide-[#E2E8F0]">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3 pt-6 first:pt-0">
              <h2 className="font-display text-xl font-bold text-[#07111E]">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {section.body}
              </p>
              {section.bullets && (
                <ul className="space-y-2 pt-1 pl-1">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#0B1320]"
                    >
                      <span className="font-mono-tech text-[#9A4D06] font-bold">→</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Inline Service CTA */}
        <div className="bg-[#07111E] text-white rounded-[2px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <span className="font-mono-tech text-xs text-[#F2B705] uppercase">
              NEED ON-SITE HELP IN SALEM?
            </span>
            <h2 className="font-display text-xl font-bold">
              {guide.relatedServiceLabel}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Speak directly with {BUSINESS.owner} at {BUSINESS.phoneDisplay}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={`/services/${guide.relatedServiceSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F2B705] hover:bg-[#DDA604] text-[#07111E] text-xs sm:text-sm font-bold rounded-[2px] mechanical-transition"
            >
              <span>View Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/25 hover:border-[#F2B705] text-white text-xs sm:text-sm font-semibold rounded-[2px] font-mono-tech mechanical-transition"
            >
              <Phone className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
