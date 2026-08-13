import Link from "next/link";
import { categoryIcons } from "@/components/icons";
import type { Categoria } from "@/lib/data/categorias";

export function CategoryCard({ categoria }: { categoria: Categoria }) {
  const Icon = categoryIcons[categoria.icono];

  return (
    <Link
      href={`/productos?categoria=${categoria.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-forest p-4 text-cream transition-transform hover:-translate-y-0.5 sm:p-6"
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-lime/20 blur-2xl transition-opacity group-hover:opacity-70" />
      <div className="relative mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-lime/20 text-lime-light sm:mb-8 sm:h-11 sm:w-11">
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
      <div className="relative">
        <h3 className="font-heading text-sm font-semibold sm:text-base">{categoria.nombre}</h3>
        <p className="mt-1 hidden text-sm leading-relaxed text-cream/70 sm:block">
          {categoria.descripcion}
        </p>
      </div>
    </Link>
  );
}
