import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { marcas } from "@/lib/data/marcas";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { withBasePath } from "@/lib/basePath";

export function BrandsSection() {
  return (
    <section className="border-y border-forest/10 bg-forest/[0.03] py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Respaldo"
          title="Marcas"
          description="Trabajamos con un portafolio multimarca para ofrecerte más alternativas de calidad, precio y disponibilidad."
        />

        {marcas.length > 0 ? (
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {marcas.map((marca) => (
              <div
                key={marca.nombre}
                className="flex items-center justify-center rounded-xl border border-forest/10 bg-cream p-5"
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
          <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-forest/20 bg-cream py-14 text-center">
            <p className="max-w-md text-sm leading-relaxed text-forest/60">
              Estamos documentando nuestro portafolio de marcas aliadas para
              publicarlo aquí. Mientras tanto, cuéntanos qué marca buscas y te
              confirmamos disponibilidad.
            </p>
            <Button href={buildWhatsAppLink("Quiero saber con qué marcas trabajan.")} icon="whatsapp" external variant="secondary">
              Preguntar por una marca
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
