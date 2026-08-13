import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Asesoría",
  description:
    "En DE AGRO analizamos la necesidad de tu cultivo y buscamos la solución más conveniente entre múltiples marcas y proveedores.",
};

const PRINCIPIOS = [
  "No vendemos por vender: recomendamos según la necesidad.",
  "No hacemos que te adaptes al inventario; buscamos que la solución se adapte a ti.",
  "No importa el tamaño de la compra: una unidad y una compra por volumen merecen la misma atención.",
  "Preferimos una conversación clara a una navegación interminable.",
];

const PROCESO = [
  {
    paso: "1. Cuéntanos qué necesitas",
    detalle: "Por WhatsApp, web o en persona. Sin formularios largos.",
  },
  {
    paso: "2. Entendemos tu necesidad",
    detalle: "Qué cultivo, qué problema, qué cantidad aproximada y para cuándo.",
  },
  {
    paso: "3. Buscamos la alternativa adecuada",
    detalle: "Comparamos entre varias marcas y proveedores de nuestra red.",
  },
  {
    paso: "4. Confirmamos producto, precio y disponibilidad",
    detalle: "Sin prometer stock que no tenemos ni resultados que no podemos garantizar.",
  },
  {
    paso: "5. Coordinamos la entrega",
    detalle: "Según tu ubicación, urgencia y volumen.",
  },
  {
    paso: "6. Te acompañamos",
    detalle: "Seguimos disponibles si necesitas orientación adicional después de la compra.",
  },
];

export default function AsesoriaPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-4xl">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Asesoría antes que transacción"
        />
        <p className="mt-5 text-lg leading-relaxed text-forest/70">
          Analizamos la necesidad de tu cultivo y buscamos la solución más
          conveniente entre múltiples marcas y proveedores, sin importar si tu
          compra es pequeña o por volumen.
        </p>

        <div className="mt-12">
          <h2 className="font-heading text-lg font-semibold text-forest">
            Nuestros principios
          </h2>
          <ul className="mt-4 space-y-3">
            {PRINCIPIOS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed text-forest/75 sm:text-base">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14">
          <h2 className="font-heading text-lg font-semibold text-forest">
            Cómo tomamos una decisión contigo
          </h2>
          <ol className="mt-6 space-y-5">
            {PROCESO.map((item) => (
              <li key={item.paso} className="rounded-xl border border-forest/10 bg-forest/[0.03] p-5">
                <p className="font-heading text-sm font-semibold text-brand-green">
                  {item.paso}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/70">
                  {item.detalle}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-forest/10 p-6">
            <h3 className="font-heading text-base font-semibold text-forest">
              Agricultura profesional
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest/65">
              Agricultores, administradores de finca, ingenieros y asesores,
              empresas con necesidades de abastecimiento y compradores
              recurrentes. Buscamos disponibilidad, volumen y soporte técnico.
            </p>
          </div>
          <div className="rounded-2xl border border-forest/10 p-6">
            <h3 className="font-heading text-base font-semibold text-forest">
              Huertas y pequeños cultivos
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest/65">
              Personas con jardín o huerta en casa, o con una necesidad
              puntual. Te explicamos en lenguaje sencillo y te ayudamos aunque
              solo necesites una unidad.
            </p>
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-brand-green px-6 py-10 text-center text-cream sm:px-10">
          <h2 className="font-heading text-xl font-bold sm:text-2xl">
            Cuéntanos qué necesitas y buscamos la alternativa adecuada.
          </h2>
          <div className="mt-6 flex justify-center">
            <Button
              href={buildWhatsAppLink()}
              icon="whatsapp"
              external
              className="!bg-cream !text-forest hover:!bg-cream/90"
            >
              Hablar con un asesor
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
