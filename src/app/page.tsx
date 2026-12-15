import Link from "next/link";
import { Phone, MessageCircle, ArrowRight, Star, CheckCircle2 } from "lucide-react";
import { BUSINESS, buildWhatsAppLink } from "@/config/business";
import { SERVICES } from "@/content/services";
import { SALEM_AREAS } from "@/content/areas";
import { PROJECTS } from "@/content/projects";
import { REVIEWS } from "@/content/reviews";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { HeroCraftFrame } from "@/components/sections/HeroCraftFrame";
import { Reveal } from "@/components/shared/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildElectricianSchema } from "@/lib/schema";

const HOW_WE_WORK = [
  {
    step: "01",
    title: "Call or Share a Photo",
    detail:
      "Tell us the issue or send a quick WhatsApp photo of your switchboard or DB box so we come prepared.",
  },
  {
    step: "02",
    title: "Clear Upfront Quote",
    detail:
      "We inspect the fault or site, explain what needs fixing in plain terms, and confirm the cost before starting work.",
  },
  {
    step: "03",
    title: "Neat Work & Safety Test",
    detail:
      "We use genuine branded materials, keep wiring clean and labeled, test earthing and breakers, and leave your space tidy.",
  },
];

const WHY_PROMISES = [
  {
    title: "Direct Work by Althaf Ahmed",
    detail:
      "The specialist you speak to is the one who handles your job—never random unverified helpers.",
  },
  {
    title: "Honest, Upfront Pricing",
    detail: "You always know the labor and material estimate before work begins.",
  },
  {
    title: "100% Genuine Branded Materials",
    detail:
      "We work with Polycab, Finolex, Havells, Schneider Electric, Legrand, and L&T—inspect sealed coils or buy materials yourself.",
  },
  {
    title: "Safety Tested Before Handover",
    detail:
      "Every circuit is checked for proper earthing, polarity, loose connections, and RCCB trip safety.",
  },
  {
    title: "Neat Finish & Workmanship Support",
    detail:
      "Clean wall finishes, labeled circuits, and dependable follow-up support if anything needs attention.",
  },
];

export default function HomePage() {
  const featuredProject = PROJECTS[0];
  const heroWaLink = buildWhatsAppLink(
    "Hi Althaf, I need electrical help in Salem. Sending details/photo here."
  );

  return (
    <>
      <JsonLd data={buildElectricianSchema()} />

      {/* 1. HERO */}
      <section className="bg-[#F4F3EF] border-b border-[#DCDAD3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="animate-hero-1 text-xs font-medium tracking-wide uppercase text-[#9A4D06]">
                Salem – {BUSINESS.address.postalCode} • Residential &amp; Commercial Electrician
              </p>

              <h1
                className="animate-hero-1 font-display font-extrabold text-[#07111E] leading-[1.07] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2.2rem, 4.1vw, 3.5rem)" }}
              >
                Safe, Reliable Electrical Work You Can Trust in Salem.
              </h1>

              <p className="animate-hero-2 text-base sm:text-[17px] text-[#334155] max-w-[54ch] leading-relaxed">
                From sudden MCB tripping and power faults to full house wiring, DB box upgrades, and
                EV chargers—handled directly by {BUSINESS.owner} with upfront pricing, genuine
                branded parts, and neat workmanship.
              </p>

              <div className="animate-hero-3 space-y-3 pt-1">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 h-12 px-6 bg-[#07111E] hover:bg-[#102033] hover:-translate-y-0.5 text-white rounded-[4px] mechanical-transition"
                  >
                    <Phone className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                    <span className="font-mono-tech font-medium tracking-tight text-sm sm:text-[15px]">
                      Call {BUSINESS.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={heroWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 h-12 px-5 bg-white hover:bg-[#F9F8F5] hover:-translate-y-0.5 border border-[#07111E] text-[#07111E] font-medium text-sm sm:text-[15px] rounded-[4px] mechanical-transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#9A4D06] shrink-0" aria-hidden="true" />
                    <span>Send Photo on WhatsApp</span>
                  </a>
                </div>

                <p className="text-xs sm:text-[13px] text-[#475569]">
                  Clear inspection charges • No hidden fees • Serving all major Salem neighborhoods
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 animate-hero-media">
              <HeroCraftFrame />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR ELECTRICAL SERVICES */}
      <section className="bg-white border-b border-[#DCDAD3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2.5">
                <h2 className="font-display heading-section text-[#07111E]">
                  Our Electrical Services
                </h2>
                <p className="text-base text-[#475569] max-w-[60ch] leading-relaxed">
                  Whether it is a quick repair at home or complete wiring for a new building, we
                  handle every job with proper load planning and safety checks.
                </p>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#07111E] hover:text-[#9A4D06] shrink-0"
              >
                <span>Compare all services</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group bg-white hover:bg-[#F4F3EF]/60 hover:-translate-y-0.5 border border-[#DCDAD3] hover:border-[#07111E] rounded-[4px] p-6 lg:p-8 flex flex-col justify-between gap-6 mechanical-transition"
                >
                  <div className="space-y-3">
                    <span className="font-mono-tech text-xs font-medium text-[#9A4D06]">
                      {service.index}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#07111E]">
                      {service.shortTitle}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{service.cardLine}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07111E]">
                    <span>View details</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#9A4D06] group-hover:translate-x-1 mechanical-transition"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}

              {/* Urgent Fault Support */}
              <Link
                href="/emergency-electrician-salem"
                className="group bg-[#FBF8EE] hover:bg-[#F4F3EF] hover:-translate-y-0.5 border border-[#DCDAD3] hover:border-[#07111E] rounded-[4px] p-6 lg:p-8 flex flex-col justify-between gap-6 mechanical-transition"
              >
                <div className="space-y-3">
                  <span className="font-mono-tech text-xs font-medium text-[#B91C1C]">URGENT</span>
                  <h3 className="font-display text-lg font-bold text-[#07111E]">
                    Urgent Fault Support
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Quick safety guidance and fast repair for tripping breakers, burning smells, or
                    sudden power blackouts at home.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C]">
                  <span>Get urgent help</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                    aria-hidden="true"
                  />
                </span>
              </Link>

              {/* Cost Estimator */}
              <Link
                href="/pricing"
                className="group bg-[#07111E] hover:bg-[#102033] hover:-translate-y-0.5 text-white rounded-[4px] p-6 lg:p-8 flex flex-col justify-between gap-6 mechanical-transition"
              >
                <div className="space-y-3">
                  <span className="font-mono-tech text-xs font-medium text-[#F2B705]">PRICING</span>
                  <h3 className="font-display text-lg font-bold text-white">
                    Cost Estimator &amp; Rates
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Check transparent starting labour rates and calculate an honest estimate range
                    before booking a visit.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2B705]">
                  <span>Estimate cost</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </Reveal>

          {/* How We Work (Simple 3-Step Flow) */}
          <Reveal delay={100}>
            <div className="pt-10 border-t border-[#DCDAD3] space-y-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#07111E]">
                How We Work
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {HOW_WE_WORK.map((item) => (
                  <div
                    key={item.step}
                    className="bg-[#F4F3EF] border border-[#DCDAD3] rounded-[4px] p-6 space-y-2.5"
                  >
                    <span className="font-mono-tech text-xs font-bold text-[#9A4D06]">
                      STEP {item.step}
                    </span>
                    <h4 className="font-display text-base font-bold text-[#07111E]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#475569] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. BEFORE & AFTER SHOWCASE */}
      <section className="bg-[#F4F3EF] border-b border-[#DCDAD3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeLabel={featuredProject.beforeLabel}
                  afterLabel={featuredProject.afterLabel}
                  beforeImageSrc="/images/before-panel.png"
                  afterImageSrc="/images/after-panel.png"
                  variant={featuredProject.visualVariant}
                  showPresets
                />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <h2 className="font-display heading-section text-[#07111E]">
                  Clean Wiring Makes a Safer Home
                </h2>
                <p className="text-base text-[#334155] max-w-[48ch] leading-relaxed">
                  Messy, overloaded switchboards hide loose connections that heat up, trip
                  repeatedly, and create fire hazards. A properly dressed MCB and 30mA RCCB panel
                  protects both your family and your appliances for years.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white border border-[#DCDAD3] rounded-[4px] text-xs font-medium text-[#07111E]">
                    {featuredProject.locality}
                  </span>
                  <span className="px-3 py-1 bg-white border border-[#DCDAD3] rounded-[4px] text-xs font-medium text-[#07111E]">
                    {featuredProject.gearUsed}
                  </span>
                  <span className="px-3 py-1 bg-white border border-[#DCDAD3] rounded-[4px] text-xs font-medium text-[#07111E]">
                    {featuredProject.duration}
                  </span>
                </div>

                <div>
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#07111E] hover:text-[#9A4D06]"
                  >
                    <span>See more completed projects</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHY CHOOSE AL-SHA ELECTRIC WORK */}
      <section className="bg-[#07111E] blueprint-grid-navy text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <h2 className="font-display heading-section text-white">
              Why Choose {BUSINESS.name}
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {WHY_PROMISES.map((item) => (
                <div key={item.title} className="space-y-2 border-t border-white/15 pt-5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="pt-8 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono-tech uppercase tracking-wider text-slate-300">
            <span className="text-[#F2B705]">Trusted OEM Brands:</span>
            {BUSINESS.preferredBrands.map((brand) => (
              <span key={brand}>{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER REVIEWS & SALEM COVERAGE */}
      <section className="bg-white border-b border-[#DCDAD3] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="space-y-8">
              <h2 className="font-display heading-section text-[#07111E]">
                What Salem Homeowners Say
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {REVIEWS.map((review) => (
                  <article
                    key={review.id}
                    className="bg-[#F4F3EF] border border-[#DCDAD3] hover:border-[#07111E] hover:-translate-y-0.5 rounded-[4px] p-6 flex flex-col justify-between gap-4 mechanical-transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-[#9A4D06]" aria-label="5 stars">
                          {Array.from({ length: review.rating }).map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-[#475569]">
                          {review.serviceTag}
                        </span>
                      </div>
                      <p className="text-sm text-[#0F172A] leading-relaxed">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="text-xs text-[#475569] pt-2 border-t border-[#DCDAD3]">
                      <span className="font-semibold text-[#07111E]">{review.author}</span> ·{" "}
                      {review.locality}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="pt-10 border-t border-[#DCDAD3] space-y-4">
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-bold text-[#07111E]">
                  Fast Local Service Across Salem
                </h3>
                <p className="text-sm text-[#475569] max-w-[60ch]">
                  Operating from our Suramangalam / Meyyanur base ({BUSINESS.address.postalCode}),
                  we reach homes, apartments, and shops across Salem quickly.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {SALEM_AREAS.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/service-areas/${area.slug}`}
                    className="px-4 py-2 bg-[#F4F3EF] hover:bg-[#07111E] hover:text-white hover:-translate-y-0.5 border border-[#DCDAD3] text-sm font-medium text-[#0B1320] rounded-[4px] mechanical-transition"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
