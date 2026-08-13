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
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Proceso" title="Cómo funciona" />

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-forest/10 bg-cream p-6"
            >
              <span className="font-heading text-3xl font-extrabold text-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-heading text-base font-semibold text-forest">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-forest/65">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
