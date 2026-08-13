"use client";

import { WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { href: "floating_button" })}
      aria-label="Hablar con DE AGRO por WhatsApp"
      className="group fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-cream shadow-lg shadow-forest/20 transition-transform hover:scale-105 sm:right-6 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:h-14 sm:w-14"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-30" />
      <WhatsAppIcon className="relative h-6 w-6" />
    </a>
  );
}
