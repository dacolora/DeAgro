import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckIcon } from "@/components/icons";
import { senalesConfianza } from "@/lib/data/confianza";

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Confianza" title="Por qué puedes confiar en DE AGRO" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {senalesConfianza.map((senal) => (
            <div key={senal.titulo} className="rounded-2xl bg-forest p-6 text-cream">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/20 text-lime-light">
                <CheckIcon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 font-heading text-base font-semibold">
                {senal.titulo}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
                {senal.detalle}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
