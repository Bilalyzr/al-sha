export type AnalyticsEventName =
  | "click_call_now"
  | "click_whatsapp"
  | "lead_form_submit"
  | "estimator_complete"
  | "portfolio_slider_interact";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params ?? {});
    }
  } catch {
    // Non-blocking analytics
  }
}
