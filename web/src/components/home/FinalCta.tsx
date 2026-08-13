import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FinalCta() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-green px-6 py-10 text-center text-cream sm:px-16 sm:py-14">
          <div className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-lime/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-forest/25 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl font-heading text-2xl font-bold leading-tight sm:text-4xl">
            ¿No encuentras lo que necesitas? Nosotros te ayudamos a conseguirlo.
          </h2>
          <div className="relative mt-7 flex justify-center sm:mt-8">
            <Button
              href={buildWhatsAppLink()}
              icon="whatsapp"
              external
              className="!bg-cream !text-forest hover:!bg-cream/90"
            >
              Hablar con DE AGRO por WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
