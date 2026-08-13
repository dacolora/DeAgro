"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/cards/ProductCard";
import { ProductFilters } from "@/components/productos/ProductFilters";
import { productos } from "@/lib/data/productos";
import { getCategoria } from "@/lib/data/categorias";

function ProductsCatalogInner() {
  const searchParams = useSearchParams();
  const categoriaSlug = searchParams.get("categoria") ?? undefined;
  const categoria = categoriaSlug ? getCategoria(categoriaSlug) : undefined;

  const lista = categoria
    ? productos.filter((p) => p.categoriaSlug === categoria.slug)
    : productos;

  return (
    <>
      <SectionHeading
        eyebrow="Catálogo"
        title={categoria ? categoria.nombre : "Productos"}
        description={
          categoria
            ? categoria.descripcion
            : "Si ya sabes qué producto necesitas, explóralo aquí. Si no estás seguro, mejor cuéntanos el problema en Soluciones."
        }
      />

      <div className="mt-8">
        <ProductFilters activeCategoria={categoria?.slug} />
      </div>

      {lista.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {lista.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-sm text-forest/60">
          Aún no hay productos publicados en esta categoría. Escríbenos por
          WhatsApp y te ayudamos a conseguirlo igual.
        </p>
      )}
    </>
  );
}

export function ProductsCatalog() {
  return (
    <Suspense fallback={null}>
      <ProductsCatalogInner />
    </Suspense>
  );
}
