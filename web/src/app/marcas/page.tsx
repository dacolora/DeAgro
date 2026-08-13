import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { marcas } from "@/lib/data/marcas";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { withBasePath } from "@/lib/basePath";

export const metadata: Metadata = {
  title: "Marcas",
  description:
    "DE AGRO trabaja con un portafolio multimarca para ofrecer más alternativas de calidad, precio y disponibilidad.",
};

export default function MarcasPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Respaldo"
          title="Un portafolio multimarca, no un solo proveedor"
          description="DE AGRO no debe verse como una agropecuaria limitada a lo que tiene almacenado, sino como un aliado que compara entre marcas y proveedores para encontrar la alternativa adecuada para tu cultivo."
        />

        {marcas.length > 0 ? (
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {marcas.map((marca) => (
              <div
                key={marca.nombre}
                className="flex items-center justify-center rounded-xl border border-forest/10 bg-white/60 p-6"
              >
                <Image
                  src={withBasePath(marca.logoSrc)}
                  alt={marca.nombre}
                  width={140}
                  height={60}
                  className="h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-forest/20 bg-forest/[0.03] py-16 text-center">
            <p className="max-w-md text-sm leading-relaxed text-forest/60">
              Estamos documentando el listado completo de marcas con las que
              trabajamos para publicarlo aquí. Cuéntanos qué marca buscas y te
              confirmamos si la manejamos.
            </p>
            <Button
              href={buildWhatsAppLink("Quiero saber con qué marcas trabajan.")}
              icon="whatsapp"
              external
            >
              Preguntar por una marca
            </Button>
          </div>
        )}

        <div className="mt-14 grid gap-6 rounded-2xl bg-forest p-8 text-cream sm:grid-cols-3 sm:p-10">
          <div>
            <h3 className="font-heading text-base font-semibold">Comparamos</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/70">
              Calidad, precio, disponibilidad y pertinencia antes de recomendar.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-base font-semibold">No inventamos</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/70">
              Solo mostramos alianzas y disponibilidad reales, verificadas.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-base font-semibold">Buscamos</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/70">
              Si no tenemos una alternativa en el momento, la buscamos en nuestra red.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
