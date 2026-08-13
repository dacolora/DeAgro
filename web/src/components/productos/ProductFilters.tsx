"use client";

import Link from "next/link";
import { categorias } from "@/lib/data/categorias";

export function ProductFilters({ activeCategoria }: { activeCategoria?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/productos"
        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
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
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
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
