import { SITE } from "@/lib/data/site";

/**
 * Construye un enlace de WhatsApp con contexto precargado, tal como pide el
 * Sistema Comercial 1.0: el usuario nunca debe llegar a una conversación en blanco.
 */
export function buildWhatsAppLink(context?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  const message = context
    ? `Hola, llegué desde la página de DE AGRO. ${context}`
    : "Hola, llegué desde la página de DE AGRO. Necesito ayuda con mi cultivo.";
  return `${base}?text=${encodeURIComponent(message)}`;
}
