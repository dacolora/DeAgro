import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { MapPinIcon } from "@/components/icons";
import { SITE } from "@/lib/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "DE AGRO es un centro de soluciones agrícolas en Medellín que ayuda a personas, agricultores y empresas a encontrar los insumos que realmente necesitan.",
};

const PERSONALIDAD = [
  "Cercana, pero profesional.",
  "Técnica sin lenguaje innecesariamente complicado.",
  "Resolutiva: primero buscamos cómo solucionar.",
  "Transparente: no prometemos lo que no podemos cumplir.",
  "Multimarca y abierta a alternativas.",
  "Orientada al acompañamiento, no únicamente a la transacción.",
];

export default function QuienesSomosPage() {
  return (
    <div className="py-10 sm:py-20">
      <Container className="max-w-4xl">
        <SectionHeading eyebrow="Quiénes somos" title="Un aliado, no un mostrador" />

        <p className="mt-5 text-lg leading-relaxed text-forest/70">
          DE AGRO es un centro de soluciones agrícolas que ayuda a personas,
          agricultores y empresas a encontrar los insumos que realmente
          necesitan, aprovechando un portafolio multimarca y una red de
          proveedores para buscar alternativas de calidad, precio,
          disponibilidad y pertinencia.
        </p>

        <div className="mt-10 rounded-2xl border border-forest/10 bg-forest/[0.03] p-6 sm:p-8">
          <h2 className="font-heading text-lg font-semibold text-forest">
            Nuestro posicionamiento
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/70 sm:text-base">
            No queremos que nos vean como una agropecuaria limitada a lo que
            tiene almacenado en bodega. Queremos ser el aliado que entiende tu
            necesidad, te orienta y consigue la alternativa adecuada, incluso
            si no está en nuestro inventario en ese momento.
          </p>
        </div>

        <div className="mt-12">
          <h2 className="font-heading text-lg font-semibold text-forest">
            Cómo somos
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
            {PERSONALIDAD.map((rasgo) => (
              <div
                key={rasgo}
                className="rounded-xl bg-forest px-3.5 py-3 text-xs font-medium text-cream/90 sm:px-5 sm:py-4 sm:text-sm"
              >
                {rasgo}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex items-center gap-3 rounded-xl border border-forest/10 p-5">
          <MapPinIcon className="h-5 w-5 shrink-0 text-brand-green" />
          <p className="text-sm text-forest/70">
            Atendemos en <strong className="text-forest">{SITE.city}</strong> y
            su área metropolitana.
          </p>
        </div>

        <div className="mt-14 text-center">
          <Button href={buildWhatsAppLink()} icon="whatsapp" external>
            Hablar con DE AGRO
          </Button>
        </div>
      </Container>
    </div>
  );
}
