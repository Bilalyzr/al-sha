"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Phone,
  CheckCircle2,
  Upload,
  X,
  AlertCircle,
  Loader2,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import {
  BUSINESS,
  SALEM_AREA_OPTIONS,
  SERVICE_TYPE_OPTIONS,
  buildWhatsAppLink,
} from "@/config/business";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  INDIAN_MOBILE_REGEX,
  MAX_FAULT_PHOTO_BYTES,
  normalizeIndianPhone,
} from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";

const clientFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name (min 2 characters)")
    .max(80, "Name must be under 80 characters"),
  phone: z
    .string()
    .trim()
    .refine((val) => INDIAN_MOBILE_REGEX.test(normalizeIndianPhone(val)), {
      message: "Enter a valid 10-digit Indian mobile number (starts with 6–9)",
    }),
  area: z.enum(SALEM_AREA_OPTIONS, {
    message: "Select your Salem locality",
  }),
  serviceType: z.enum(SERVICE_TYPE_OPTIONS, {
    message: "Select required service",
  }),
  details: z.string().max(500, "Keep notes under 500 characters").optional(),
  honeypot: z.string().optional(),
});

type ClientFormValues = z.infer<typeof clientFormSchema>;

interface QuoteFormProps {
  mode?: "compact" | "full";
  defaultService?: (typeof SERVICE_TYPE_OPTIONS)[number];
  defaultArea?: (typeof SALEM_AREA_OPTIONS)[number];
  heading?: string;
  subheading?: string;
}

export function QuoteForm({
  mode = "full",
  defaultService = "Electrical Repairs & Troubleshooting",
  defaultArea = "Suramangalam (636005)",
  heading = `DIRECT CALLBACK — ${BUSINESS.owner.toUpperCase()}`,
  subheading,
}: QuoteFormProps) {
  const [faultPhoto, setFaultPhoto] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<ClientFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      area: defaultArea,
      serviceType: defaultService,
      details: "",
      honeypot: "",
    },
  });

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (
      !ALLOWED_IMAGE_MIME_TYPES.includes(
        file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
      )
    ) {
      setPhotoError("Only JPG, PNG, or WebP images are supported.");
      return;
    }

    if (file.size > MAX_FAULT_PHOTO_BYTES) {
      setPhotoError("Photo must be 5 MB or smaller.");
      return;
    }

    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }

    setFaultPhoto(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setFaultPhoto(null);
    setPhotoPreviewUrl(null);
    setPhotoError(null);
  };

  const onSubmit = async (values: ClientFormValues) => {
    setSubmitError(null);
    try {
      const formData = new FormData();
      formData.append("name", values.name.trim());
      formData.append("phone", normalizeIndianPhone(values.phone));
      formData.append("area", values.area);
      formData.append("serviceType", values.serviceType);
      formData.append("details", values.details?.trim() ?? "");
      formData.append("honeypot", values.honeypot ?? "");
      formData.append(
        "pagePath",
        typeof window !== "undefined" ? window.location.pathname : "/"
      );
      if (faultPhoto) {
        formData.append("faultPhoto", faultPhoto);
      }

      const res = await fetch("/api/lead", {
        method: "POST",
        body: formData,
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !payload.ok) {
        setSubmitError(
          payload.error ||
            `Could not submit right now. Please call ${BUSINESS.phoneDisplay} directly.`
        );
        return;
      }

      trackEvent("lead_form_submit", {
        serviceType: values.serviceType,
        area: values.area,
        mode,
      });
      setSubmittedData(values);
      clearPhoto();
      reset();
    } catch {
      setSubmitError(
        `Network error. Please call ${BUSINESS.owner} directly at ${BUSINESS.phoneDisplay}.`
      );
    }
  };

  if (submittedData) {
    const waFollowUp = buildWhatsAppLink(
      `Hi Althaf, I just requested a callback on the website.\nName: ${submittedData.name}\nArea: ${submittedData.area}\nService: ${submittedData.serviceType}`
    );

    return (
      <div className="bg-white border border-[#07111E] rounded-[2px] overflow-hidden">
        <div className="bg-[#07111E] px-5 py-3.5 flex items-center justify-between gap-2 text-white">
          <span className="font-mono-tech text-xs tracking-wider uppercase text-[#F2B705]">
            DISPATCH LOGGED // CONFIRMED
          </span>
          <CheckCircle2 className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
        </div>

        <div className="p-6 space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0B1320]">
              Callback Request Received
            </h3>
            <p className="text-sm text-[#475569] mt-1">
              Thank you, <span className="font-semibold text-[#0B1320]">{submittedData.name}</span>.{" "}
              {BUSINESS.owner} will review your request for{" "}
              <span className="font-semibold text-[#0B1320]">{submittedData.area}</span> and call
              you back shortly.
            </p>
          </div>

          <div className="bg-[#FBF8EE] border border-[#DCDAD3] rounded-[2px] p-3.5 text-xs text-[#0B1320] space-y-1">
            <p className="font-semibold text-[#9A4D06]">Need immediate fault support?</p>
            <p>
              Call directly:{" "}
              <a href={BUSINESS.phoneHref} className="font-mono-tech font-bold underline">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={waFollowUp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#07111E] text-white text-sm font-semibold rounded-[2px] hover:bg-[#0F1D2E] mechanical-transition"
            >
              <MessageCircle className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
              <span>Send Photo on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedData(null)}
              className="px-4 py-2.5 text-sm font-semibold text-[#475569] border border-[#DCDAD3] rounded-[2px] hover:border-[#07111E] mechanical-transition"
            >
              New Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white border border-[#07111E] rounded-[2px] overflow-hidden"
    >
      {/* Dark Architectural Dispatch Header Strip */}
      <div className="bg-[#07111E] px-5 py-3.5 flex items-center justify-between gap-3 border-b border-white/12">
        <span className="font-mono-tech text-[11px] font-medium tracking-[0.14em] uppercase text-white truncate">
          {heading}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#15803D]/20 border border-[#15803D] text-emerald-300 font-mono-tech text-[10px] rounded-[2px] shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
          FAST SLA
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {subheading && (
          <p className="text-xs sm:text-sm text-[#475569] pb-2 border-b border-[#E2E8F0]">
            {subheading}
          </p>
        )}

        {/* Honeypot field */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
          {...register("honeypot")}
        />

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3 bg-red-50 border border-[#B91C1C]/30 text-[#B91C1C] text-xs rounded-[2px]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        <div className="space-y-3.5">
          <div>
            <label
              htmlFor={`name-${mode}`}
              className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#0B1320] mb-1.5"
            >
              01 / Your Name *
            </label>
            <input
              id={`name-${mode}`}
              type="text"
              placeholder="e.g., Ramesh Kumar"
              {...register("name")}
              className="w-full px-3.5 py-2.5 text-base bg-white border border-[#DCDAD3] rounded-[2px] text-[#0B1320] placeholder:text-slate-400 focus:outline-none focus:border-[#07111E] focus:ring-1 focus:ring-[#07111E] mechanical-transition"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`phone-${mode}`}
              className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#0B1320] mb-1.5"
            >
              02 / 10-Digit Mobile *
            </label>
            <input
              id={`phone-${mode}`}
              type="tel"
              inputMode="numeric"
              placeholder="e.g., 98765 43210"
              {...register("phone")}
              className="w-full px-3.5 py-2.5 text-base font-mono-tech bg-white border border-[#DCDAD3] rounded-[2px] text-[#0B1320] placeholder:text-slate-400 focus:outline-none focus:border-[#07111E] focus:ring-1 focus:ring-[#07111E] mechanical-transition"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone.message}</p>
            )}
          </div>

          <div className={mode === "full" ? "grid grid-cols-1 sm:grid-cols-2 gap-3.5" : "grid grid-cols-1 sm:grid-cols-2 gap-3"}>
            <div>
              <label
                htmlFor={`area-${mode}`}
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#0B1320] mb-1.5"
              >
                03 / Salem Locality *
              </label>
              <select
                id={`area-${mode}`}
                {...register("area")}
                className="w-full px-3 py-2.5 text-base sm:text-sm bg-white border border-[#DCDAD3] rounded-[2px] text-[#0B1320] focus:outline-none focus:border-[#07111E] focus:ring-1 focus:ring-[#07111E] mechanical-transition"
              >
                {SALEM_AREA_OPTIONS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
              {errors.area && (
                <p className="mt-1 text-xs text-[#B91C1C]">{errors.area.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`service-${mode}`}
                className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#0B1320] mb-1.5"
              >
                04 / Work Scope *
              </label>
              <select
                id={`service-${mode}`}
                {...register("serviceType")}
                className="w-full px-3 py-2.5 text-base sm:text-sm bg-white border border-[#DCDAD3] rounded-[2px] text-[#0B1320] focus:outline-none focus:border-[#07111E] focus:ring-1 focus:ring-[#07111E] mechanical-transition"
              >
                {SERVICE_TYPE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.serviceType && (
                <p className="mt-1 text-xs text-[#B91C1C]">{errors.serviceType.message}</p>
              )}
            </div>
          </div>

          {mode === "full" && (
            <>
              <div>
                <label
                  htmlFor="details-full"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#0B1320] mb-1.5"
                >
                  05 / Symptom or Scope Notes (Optional)
                </label>
                <textarea
                  id="details-full"
                  rows={3}
                  placeholder="e.g., 3-phase RCCB tripping when kitchen geyser is switched on, or 7.4kW EV charger quote..."
                  {...register("details")}
                  className="w-full px-3.5 py-2.5 text-base bg-white border border-[#DCDAD3] rounded-[2px] text-[#0B1320] placeholder:text-slate-400 focus:outline-none focus:border-[#07111E] focus:ring-1 focus:ring-[#07111E] mechanical-transition"
                />
                {errors.details && (
                  <p className="mt-1 text-xs text-[#B91C1C]">{errors.details.message}</p>
                )}
              </div>

              <div>
                <span className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#0B1320] mb-1.5">
                  06 / Fault / DB Photo (Optional · Max 5 MB)
                </span>
                {!photoPreviewUrl ? (
                  <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-[#94A3B8] bg-[#F4F3EF] hover:border-[#07111E] rounded-[2px] cursor-pointer text-xs font-medium text-[#475569] mechanical-transition">
                    <Upload className="w-4 h-4 text-[#9A4D06]" aria-hidden="true" />
                    <span>Upload JPG, PNG, or WebP of switchboard / DB</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between gap-3 p-2.5 border border-[#DCDAD3] bg-[#F4F3EF] rounded-[2px]">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoPreviewUrl}
                        alt="Uploaded electrical fault preview"
                        className="w-12 h-12 object-cover rounded-[2px] border border-[#DCDAD3]"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#0B1320] truncate">
                          {faultPhoto?.name}
                        </p>
                        <p className="text-[11px] font-mono-tech text-[#475569]">
                          {faultPhoto ? `${(faultPhoto.size / 1024).toFixed(0)} KB` : ""}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={clearPhoto}
                      aria-label="Remove uploaded photo"
                      className="p-1.5 text-[#475569] hover:text-[#B91C1C]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {photoError && <p className="mt-1 text-xs text-[#B91C1C]">{photoError}</p>}
              </div>
            </>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group w-full py-3.5 px-5 bg-[#F2B705] hover:bg-[#DDA604] disabled:opacity-60 text-[#07111E] font-bold text-sm rounded-[2px] mechanical-transition flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07111E]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Dispatching Request...</span>
            </>
          ) : (
            <>
              <span>Request Callback from {BUSINESS.owner}</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 mechanical-transition"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-[11px] text-[#475569]">
          <span>{BUSINESS.inspectionPolicy.feeDisplay} visit fee waived on work</span>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1 font-mono-tech font-medium text-[#9A4D06] hover:underline"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </form>
  );
}
