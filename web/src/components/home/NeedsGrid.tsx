import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { soluciones } from "@/lib/data/soluciones";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function NeedsGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Empieza por tu necesidad"
          title="¿Qué necesitas resolver?"
          description="No importa el tamaño de tu necesidad: cuéntanos el problema y te ayudamos a encontrar la alternativa adecuada."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {soluciones.map((solucion) => (
            <SolutionCard key={solucion.slug} solucion={solucion} />
          ))}

          <Link
            href="/productos"
            className="group flex flex-col justify-between rounded-2xl border border-dashed border-forest/25 p-6 transition-colors hover:border-brand-green/40 hover:bg-forest/5"
          >
            <div>
              <h3 className="font-heading text-lg font-semibold text-forest">
                Buscar un producto específico
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-forest/65">
                Ya sabes qué necesitas. Explora el catálogo completo.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
              Ver productos
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <a
            href={buildWhatsAppLink("No sé qué producto necesito, ¿me pueden orientar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl bg-brand-green p-6 text-cream transition-transform hover:-translate-y-0.5"
          >
            <div>
              <h3 className="font-heading text-lg font-semibold">
                No sé qué producto necesito
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream/80">
                Cuéntanos qué está pasando en tu cultivo y te orientamos.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
              <WhatsAppIcon className="h-4 w-4" />
              Hablar con un asesor
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
