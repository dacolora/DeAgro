import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contacto/ContactForm";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "@/components/icons";
import { SITE } from "@/lib/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Habla con DE AGRO por WhatsApp, teléfono o visítanos en Medellín.",
};

export default function ContactoPage() {
  return (
    <div className="py-10 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Contacto"
          title="Hablemos de tu cultivo"
          description="El canal más rápido es WhatsApp. Si prefieres, cuéntanos aquí y nosotros abrimos la conversación."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-forest/[0.03] p-5 transition-colors hover:border-brand-green/30"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-forest">WhatsApp</p>
                <p className="text-sm text-forest/60">Respuesta más rápida</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-forest/10 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-forest">Teléfono</p>
                <p className="text-sm text-forest/60">{SITE.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-forest/10 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-forest">Cobertura</p>
                <p className="text-sm text-forest/60">{SITE.city}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-forest/10 bg-cream p-6 sm:p-8">
            <h2 className="font-heading text-lg font-semibold text-forest">
              Cuéntanos tu necesidad
            </h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
