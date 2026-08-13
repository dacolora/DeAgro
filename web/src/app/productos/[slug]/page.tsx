import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/cards/ProductCard";
import { CheckIcon, ArrowRightIcon } from "@/components/icons";
import { productos, getProducto } from "@/lib/data/productos";
import { getCategoria } from "@/lib/data/categorias";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/productos/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const producto = getProducto(slug);
  if (!producto) return {};
  return {
    title: producto.nombre,
    description: producto.problema,
  };
}

export default async function ProductoPage(props: PageProps<"/productos/[slug]">) {
  const { slug } = await props.params;
  const producto = getProducto(slug);
  if (!producto) notFound();

  const categoria = getCategoria(producto.categoriaSlug);
  const relacionados = productos
    .filter((p) => p.categoriaSlug === producto.categoriaSlug && p.slug !== producto.slug)
    .slice(0, 3);
  const whatsappHref = buildWhatsAppLink(
    `Quiero consultar disponibilidad y precio de: ${producto.nombre}.`
  );

  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-4xl">
        <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-forest/50">
          <Link href="/productos" className="hover:text-brand-green">
            Productos
          </Link>
          {categoria && (
            <>
              <span>/</span>
              <Link
                href={`/productos?categoria=${categoria.slug}`}
                className="hover:text-brand-green"
              >
                {categoria.nombre}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-forest/70">{producto.nombre}</span>
        </nav>

        {categoria && (
          <span className="mb-4 inline-flex w-fit items-center rounded-full bg-lime/15 px-3 py-1 text-xs font-semibold text-brand-green-dark">
            {categoria.nombre}
          </span>
        )}

        <h1 className="font-heading text-3xl font-extrabold leading-tight text-forest sm:text-4xl">
          {producto.nombre}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-forest/70">
          {producto.problema}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={whatsappHref} icon="whatsapp" external>
            Consultar disponibilidad y precio
          </Button>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-heading text-lg font-semibold text-forest">
              Usos y características
            </h2>
            <ul className="mt-4 space-y-3">
              {producto.usos.map((uso) => (
                <li key={uso} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-forest/75">{uso}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-forest">
              Presentaciones
            </h2>
            <ul className="mt-4 space-y-2">
              {producto.presentaciones.map((p) => (
                <li
                  key={p}
                  className="rounded-lg border border-forest/10 bg-forest/[0.03] px-4 py-2.5 text-sm font-medium text-forest/75"
                >
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-forest/50">
              Disponibilidad sujeta a inventario y proveedor. Confirmamos
              cantidad y fecha de entrega por WhatsApp.
            </p>
          </div>
        </div>

        {producto.advertencia && (
          <div className="mt-10 rounded-xl border border-gold-dark/30 bg-gold/10 p-5">
            <p className="text-sm leading-relaxed text-forest/75">
              <span className="font-semibold text-forest">Uso responsable: </span>
              {producto.advertencia}
            </p>
          </div>
        )}

        {relacionados.length > 0 && (
          <div className="mt-14">
            <h2 className="font-heading text-lg font-semibold text-forest">
              Alternativas relacionadas
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((p) => (
                <ProductCard key={p.slug} producto={p} />
              ))}
            </div>
          </div>
        )}

        <Link
          href="/productos"
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-forest/60 hover:text-brand-green"
        >
          <ArrowRightIcon className="h-4 w-4 rotate-180" />
          Ver todo el catálogo
        </Link>
      </Container>
    </div>
  );
}
