import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/cards/ProductCard";
import { productos } from "@/lib/data/productos";

export function FeaturedProducts() {
  const destacados = productos.filter((p) => p.destacado).slice(0, 4);

  return (
    <section className="border-y border-forest/10 bg-forest/[0.03] py-12 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end sm:gap-6">
          <SectionHeading eyebrow="Prueba de capacidad" title="Productos destacados" />
          <Button href="/productos" variant="secondary" className="shrink-0">
            Ver catálogo completo
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {destacados.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      </Container>
    </section>
  );
}
