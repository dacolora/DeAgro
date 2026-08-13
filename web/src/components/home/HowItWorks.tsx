import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  { title: "Cuéntanos qué necesitas", detail: "Por WhatsApp, web o en persona." },
  { title: "Entendemos tu necesidad", detail: "Cultivo, problema y cantidad aproximada." },
  { title: "Buscamos la alternativa adecuada", detail: "Comparamos entre marcas y proveedores." },
  { title: "Confirmamos producto, precio y disponibilidad", detail: "Sin promesas que no podamos cumplir." },
  { title: "Coordinamos la entrega", detail: "Según tu ubicación y urgencia." },
  { title: "Te acompañamos", detail: "Seguimos disponibles si necesitas orientación adicional." },
];

export function HowItWorks() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Proceso" title="Cómo funciona" />

        <ol className="mt-8 grid gap-3 sm:mt-10 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative flex items-start gap-3 rounded-xl border border-forest/10 bg-cream p-4 sm:block sm:rounded-2xl sm:p-6"
            >
              <span className="font-heading text-xl font-extrabold text-lime sm:text-3xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="sm:mt-3">
                <h3 className="font-heading text-sm font-semibold text-forest sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-forest/65 sm:mt-1.5 sm:text-sm">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
