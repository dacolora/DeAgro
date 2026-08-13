import Link from "next/link";
import { categoryIcons } from "@/components/icons";
import type { Categoria } from "@/lib/data/categorias";

export function CategoryCard({ categoria }: { categoria: Categoria }) {
  const Icon = categoryIcons[categoria.icono];

  return (
    <Link
      href={`/productos?categoria=${categoria.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-forest p-6 text-cream transition-transform hover:-translate-y-0.5"
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-lime/20 blur-2xl transition-opacity group-hover:opacity-70" />
      <div className="relative mb-8 flex h-11 w-11 items-center justify-center rounded-xl bg-lime/20 text-lime-light">
        <Icon className="h-5 w-5" />
      </div>
      <div className="relative">
        <h3 className="font-heading text-base font-semibold">{categoria.nombre}</h3>
        <p className="mt-1 text-sm leading-relaxed text-cream/70">
          {categoria.descripcion}
        </p>
      </div>
    </Link>
  );
}
