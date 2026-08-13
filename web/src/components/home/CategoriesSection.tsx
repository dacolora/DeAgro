import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { categorias } from "@/lib/data/categorias";

export function CategoriesSection() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Portafolio"
          title="Categorías"
          description="Un vistazo rápido a lo que manejamos. Si no ves tu categoría, pregúntanos: probablemente también podamos conseguirla."
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-5">
          {categorias.map((categoria) => (
            <CategoryCard key={categoria.slug} categoria={categoria} />
          ))}
        </div>
      </Container>
    </section>
  );
}
