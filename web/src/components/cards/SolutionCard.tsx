import Link from "next/link";
import { categoryIcons } from "@/components/icons";
import { ArrowRightIcon } from "@/components/icons";
import type { Solucion } from "@/lib/data/soluciones";
import { getCategoria } from "@/lib/data/categorias";

export function SolutionCard({ solucion }: { solucion: Solucion }) {
  const categoria = getCategoria(solucion.categoriaSlug);
  const Icon = categoria ? categoryIcons[categoria.icono] : categoryIcons.leaf;

  return (
    <Link
      href={`/soluciones/${solucion.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-forest/10 bg-cream p-4 transition-all hover:-translate-y-0.5 hover:border-brand-green/30 hover:shadow-lg hover:shadow-forest/5 sm:p-6"
    >
      <div>
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green sm:mb-4 sm:h-11 sm:w-11">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
        <h3 className="font-heading text-sm font-semibold text-forest sm:text-lg">
          {solucion.titulo}
        </h3>
        <p className="mt-1.5 hidden text-sm leading-relaxed text-forest/65 sm:block">
          {solucion.resumen}
        </p>
      </div>
      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green sm:mt-5 sm:text-sm">
        Ver solución
        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
      </span>
    </Link>
  );
}
