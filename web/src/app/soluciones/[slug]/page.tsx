import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/cards/ProductCard";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import { soluciones, getSolucion } from "@/lib/data/soluciones";
import { getCategoria } from "@/lib/data/categorias";
import { getProductosRelacionados } from "@/lib/data/productos";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return soluciones.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/soluciones/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const solucion = getSolucion(slug);
  if (!solucion) return {};
  return {
    title: solucion.titulo,
    description: solucion.problema,
  };
}

export default async function SolucionPage(props: PageProps<"/soluciones/[slug]">) {
  const { slug } = await props.params;
  const solucion = getSolucion(slug);
  if (!solucion) notFound();

  const categoria = getCategoria(solucion.categoriaSlug);
  const productos = getProductosRelacionados(solucion.productosSlugs);
  const whatsappHref = buildWhatsAppLink(solucion.whatsappContext);

  return (
    <div className="py-10 sm:py-20">
      <Container className="max-w-4xl">
        <nav className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-forest/50">
          <Link href="/soluciones" className="hover:text-brand-green">
            Soluciones
          </Link>
          <span>/</span>
          <span className="text-forest/70">{solucion.titulo}</span>
        </nav>

        {categoria && (
          <span className="mb-4 inline-flex w-fit items-center rounded-full bg-lime/15 px-3 py-1 text-xs font-semibold text-brand-green-dark">
            {categoria.nombre}
          </span>
        )}

        <h1 className="font-heading text-3xl font-extrabold leading-tight text-forest sm:text-4xl">
          {solucion.titulo}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-forest/70">
          {solucion.problema}
        </p>

        <div className="mt-6">
          <Button href={whatsappHref} icon="whatsapp" external>
            Hablar con un asesor sobre esto
          </Button>
        </div>

        <div className="mt-12 rounded-2xl border border-forest/10 bg-forest/[0.03] p-6 sm:p-8">
          <h2 className="font-heading text-lg font-semibold text-forest">Contexto</h2>
          <p className="mt-3 text-sm leading-relaxed text-forest/70 sm:text-base">
            {solucion.contexto}
          </p>
        </div>

        <div className="mt-10">
          <h2 className="font-heading text-lg font-semibold text-forest">
            Cómo lo resolvemos
          </h2>
          <ul className="mt-4 space-y-3">
            {solucion.opciones.map((opcion) => (
              <li key={opcion} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm leading-relaxed text-forest/75 sm:text-base">
                  {opcion}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {productos.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-lg font-semibold text-forest">
              Productos relacionados
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {productos.map((producto) => (
                <ProductCard key={producto.slug} producto={producto} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 rounded-2xl bg-forest px-6 py-10 text-center text-cream sm:px-10">
          <h2 className="font-heading text-xl font-bold sm:text-2xl">
            Te asesoramos, buscamos la mejor alternativa y te acompañamos hasta
            tener la solución.
          </h2>
          <div className="mt-6 flex justify-center">
            <Button
              href={whatsappHref}
              icon="whatsapp"
              external
              className="!bg-cream !text-forest hover:!bg-cream/90"
            >
              Hablar con DE AGRO por WhatsApp
            </Button>
          </div>
        </div>

        <Link
          href="/soluciones"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-forest/60 hover:text-brand-green"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          Ver todas las soluciones
        </Link>
      </Container>
    </div>
  );
}
