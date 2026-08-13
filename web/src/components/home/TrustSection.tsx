import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckIcon } from "@/components/icons";
import { senalesConfianza } from "@/lib/data/confianza";

export function TrustSection() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Confianza" title="Por qué puedes confiar en DE AGRO" />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {senalesConfianza.map((senal) => (
            <div key={senal.titulo} className="rounded-2xl bg-forest p-4 text-cream sm:p-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime/20 text-lime-light sm:h-9 sm:w-9">
                <CheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </div>
              <h3 className="mt-3 font-heading text-sm font-semibold sm:mt-4 sm:text-base">
                {senal.titulo}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-cream/70 sm:text-sm">
                {senal.detalle}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
