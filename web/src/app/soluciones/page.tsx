import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { soluciones } from "@/lib/data/soluciones";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Soluciones para tu cultivo",
  description:
    "Cuéntanos qué necesitas resolver en tu cultivo: plagas, hongos, malezas, nutrición o roedores. Te ayudamos a encontrar la alternativa adecuada.",
};

export default function SolucionesPage() {
  return (
    <div className="py-10 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Soluciones"
          title="¿Qué necesitas resolver en tu cultivo?"
          description="No partimos del catálogo, partimos de tu problema. Elige la situación que más se parece a la tuya y te mostramos cómo la resolvemos."
        />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-3">
          {soluciones.map((solucion) => (
            <SolutionCard key={solucion.slug} solucion={solucion} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-forest/10 bg-forest/[0.03] px-6 py-10 text-center">
          <h3 className="font-heading text-xl font-semibold text-forest">
            ¿Tu problema no está en la lista?
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-forest/65">
            Cuéntanos qué está pasando en tu cultivo y buscamos la alternativa
            adecuada, aunque no encaje en una categoría exacta.
          </p>
          <Button href={buildWhatsAppLink()} icon="whatsapp" external>
            Hablar con un asesor
          </Button>
        </div>
      </Container>
    </div>
  );
}
