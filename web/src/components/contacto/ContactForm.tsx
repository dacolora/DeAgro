"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/data/site";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

export function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [necesidad, setNecesidad] = useState("");
  const [cultivo, setCultivo] = useState("");
  const [cantidad, setCantidad] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const lines = [
      "Hola, llegué desde la página de DE AGRO.",
      nombre && `Mi nombre es ${nombre}.`,
      necesidad && `Necesito ayuda con: ${necesidad}.`,
      cultivo && `Cultivo o uso: ${cultivo}.`,
      cantidad && `Cantidad aproximada: ${cantidad}.`,
    ].filter(Boolean);

    const message = encodeURIComponent(lines.join(" "));
    trackEvent("contact_form_submit", { necesidad });
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${message}`, "_blank");
  }

  const inputClasses =
    "w-full rounded-lg border border-forest/15 bg-cream px-4 py-2.5 text-sm text-forest placeholder:text-forest/40 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-forest/70">Nombre</label>
        <input
          className={inputClasses}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Tu nombre"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-forest/70">
          ¿Qué necesitas resolver?
        </label>
        <textarea
          className={inputClasses}
          rows={3}
          value={necesidad}
          onChange={(e) => setNecesidad(e.target.value)}
          placeholder="Ej: tengo hongos en el cultivo de tomate"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-forest/70">
            Cultivo o uso
          </label>
          <input
            className={inputClasses}
            value={cultivo}
            onChange={(e) => setCultivo(e.target.value)}
            placeholder="Ej: café, huerta casera"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-forest/70">
            Cantidad aproximada
          </label>
          <input
            className={inputClasses}
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            placeholder="Ej: 1 unidad, 10 bultos"
          />
        </div>
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold font-heading text-cream transition-colors hover:bg-brand-green-dark sm:w-auto"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Enviar por WhatsApp
      </button>
      <p className="text-xs text-forest/45">
        Al enviar, se abrirá WhatsApp con tu mensaje listo para confirmar y enviar.
      </p>
    </form>
  );
}
