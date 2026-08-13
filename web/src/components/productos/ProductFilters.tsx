"use client";

import Link from "next/link";
import { categorias } from "@/lib/data/categorias";

export function ProductFilters({ activeCategoria }: { activeCategoria?: string }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
      <Link
        href="/productos"
        className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
          !activeCategoria
            ? "border-brand-green bg-brand-green text-cream"
            : "border-forest/15 text-forest/70 hover:border-brand-green/40"
        }`}
      >
        Todas
      </Link>
      {categorias.map((categoria) => (
        <Link
          key={categoria.slug}
          href={`/productos?categoria=${categoria.slug}`}
          className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            activeCategoria === categoria.slug
              ? "border-brand-green bg-brand-green text-cream"
              : "border-forest/15 text-forest/70 hover:border-brand-green/40"
          }`}
        >
          {categoria.nombre}
        </Link>
      ))}
    </div>
  );
}
