import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center py-24">
      <Container className="max-w-xl text-center">
        <p className="font-heading text-6xl font-extrabold text-lime">404</p>
        <h1 className="mt-4 font-heading text-2xl font-bold text-forest">
          No encontramos esta página
        </h1>
        <p className="mt-3 text-forest/65">
          Puede que el enlace haya cambiado. Si buscabas un producto o una
          solución para tu cultivo, cuéntanos y te ayudamos a encontrarlo.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">Volver al inicio</Button>
          <Button href={buildWhatsAppLink()} icon="whatsapp" external variant="secondary">
            Hablar con un asesor
          </Button>
        </div>
      </Container>
    </div>
  );
}
