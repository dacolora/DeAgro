import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import type { Producto } from "@/lib/data/productos";
import { getCategoria } from "@/lib/data/categorias";

export function ProductCard({ producto }: { producto: Producto }) {
  const categoria = getCategoria(producto.categoriaSlug);

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex flex-col rounded-2xl border border-forest/10 bg-white/60 p-4 transition-all hover:-translate-y-0.5 hover:border-brand-green/30 hover:shadow-lg hover:shadow-forest/5 sm:p-6"
    >
      {categoria && (
        <span className="mb-2.5 inline-flex w-fit items-center rounded-full bg-lime/15 px-2.5 py-1 text-[11px] font-semibold text-brand-green-dark sm:mb-3 sm:px-3 sm:text-xs">
          {categoria.nombre}
        </span>
      )}
      <h3 className="font-heading text-sm font-semibold text-forest sm:text-base">
        {producto.nombre}
      </h3>
      <p className="mt-1.5 hidden text-sm leading-relaxed text-forest/65 sm:block">
        {producto.problema}
      </p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green sm:mt-4 sm:text-sm">
        <span className="sm:hidden">Consultar</span>
        <span className="hidden sm:inline">Consultar disponibilidad y precio</span>
        <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
      </span>
    </Link>
  );
}
