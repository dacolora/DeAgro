import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeafIcon, HandshakeIcon, ShieldIcon, SproutIcon, TargetIcon } from "@/components/icons";

const REASONS = [
  {
    icon: LeafIcon,
    title: "Multimarca",
    detail: "Más alternativas para comparar antes de decidir.",
  },
  {
    icon: HandshakeIcon,
    title: "Asesoría",
    detail: "Te ayudamos a elegir según tu necesidad real.",
  },
  {
    icon: TargetIcon,
    title: "Cualquier escala",
    detail: "Atendemos compras pequeñas y pedidos por volumen.",
  },
  {
    icon: SproutIcon,
    title: "Gestión de abastecimiento",
    detail: "Buscamos disponibilidad y opciones en nuestra red.",
  },
  {
    icon: ShieldIcon,
    title: "Acompañamiento",
    detail: "No desaparecemos después de vender.",
  },
];

export function WhyDeAgro() {
  return (
    <section className="border-y border-forest/10 bg-forest/[0.03] py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Nuestra manera de trabajar" title="Por qué DE AGRO" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map((reason) => (
            <div key={reason.title} className="flex flex-col gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
                <reason.icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-semibold text-forest">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-forest/65">{reason.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
