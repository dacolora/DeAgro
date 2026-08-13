import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import type { Producto } from "@/lib/data/productos";
import { getCategoria } from "@/lib/data/categorias";

export function ProductCard({ producto }: { producto: Producto }) {
  const categoria = getCategoria(producto.categoriaSlug);

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex flex-col rounded-2xl border border-forest/10 bg-white/60 p-6 transition-all hover:-translate-y-0.5 hover:border-brand-green/30 hover:shadow-lg hover:shadow-forest/5"
    >
      {categoria && (
        <span className="mb-3 inline-flex w-fit items-center rounded-full bg-lime/15 px-3 py-1 text-xs font-semibold text-brand-green-dark">
          {categoria.nombre}
        </span>
      )}
      <h3 className="font-heading text-base font-semibold text-forest">
        {producto.nombre}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-forest/65">
        {producto.problema}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
        Consultar disponibilidad y precio
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
