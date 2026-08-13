// Punto único de integración para Meta Pixel / Conversions API y Google
// Analytics. El Sistema Comercial 1.0 pide medir clics a WhatsApp,
// formularios y eventos de conversión (secciones 8, 9 y 10).
//
// Para activarlo:
// 1. Agrega el snippet de Meta Pixel y/o Google Analytics en src/app/layout.tsx.
// 2. Sustituye los console.log de abajo por window.fbq(...) / window.gtag(...).
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

type AnalyticsEvent =
  | "whatsapp_click"
  | "product_inquiry_click"
  | "solution_view"
  | "contact_form_submit";

export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;

  if (window.fbq) {
    window.fbq("trackCustom", event, params);
  }
  if (window.gtag) {
    window.gtag("event", event, params);
  }
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, params);
  }
}
