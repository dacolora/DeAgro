import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CheckIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const PROOF_POINTS = [
  "Portafolio multimarca",
  "Desde 1 unidad hasta volumen",
  "Asesoría antes de vender",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-forest/10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-32 h-96 w-96 rounded-full bg-lime/25 blur-3xl" />
        <div className="absolute -right-16 top-1/3 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      </div>

      <Container className="grid items-center gap-10 py-10 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-28">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-brand-green sm:mb-5 sm:tracking-[0.14em]">
            Centro de soluciones agrícolas · Medellín
          </p>
          <h1 className="font-heading text-[2.15rem] font-extrabold leading-[1.1] text-forest sm:text-5xl lg:text-[3.4rem]">
            Lo que tu cultivo necesita,{" "}
            <span className="text-brand-green">nosotros lo conseguimos.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/70 sm:mt-6 sm:text-lg">
            Encuentra la solución adecuada para tu cultivo con asesoría, múltiples
            marcas y opciones desde una unidad hasta compras por volumen.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <Button href={buildWhatsAppLink()} icon="whatsapp" external>
              Hablar con un asesor por WhatsApp
            </Button>
            <Button href="/soluciones" variant="secondary">
              Ver soluciones
            </Button>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 sm:mt-9">
            {PROOF_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-semibold text-forest/70">
                <CheckIcon className="h-4 w-4 text-brand-green" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative overflow-hidden rounded-3xl bg-forest p-8 text-cream shadow-xl shadow-forest/15 sm:p-10">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/25 blur-2xl" />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-lime-light">
              ¿Qué necesitas resolver hoy?
            </p>
            <p className="mt-4 font-heading text-2xl font-bold leading-snug">
              Cuéntanos tu necesidad y buscamos la alternativa adecuada.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "Controlar plagas, hongos o malezas",
                "Mejorar la nutrición del cultivo",
                "Controlar roedores en cultivo o bodega",
                "Comparar alternativas de varias marcas",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-cream/10 px-4 py-3 text-sm font-medium text-cream/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime-light" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
