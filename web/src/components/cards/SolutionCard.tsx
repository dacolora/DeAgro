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
      className="group flex flex-col justify-between rounded-2xl border border-forest/10 bg-cream p-6 transition-all hover:-translate-y-0.5 hover:border-brand-green/30 hover:shadow-lg hover:shadow-forest/5"
    >
      <div>
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-heading text-lg font-semibold text-forest">
          {solucion.titulo}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-forest/65">
          {solucion.resumen}
        </p>
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
        Ver solución
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
