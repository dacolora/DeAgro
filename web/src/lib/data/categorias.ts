export type Categoria = {
  slug: string;
  nombre: string;
  descripcion: string;
  icono: "leaf" | "shield" | "droplet" | "bug" | "sprout" | "target";
};

export const categorias: Categoria[] = [
  {
    slug: "fertilizantes-nutricion",
    nombre: "Fertilizantes y nutrición",
    descripcion: "Nutrición edáfica y foliar para cada etapa del cultivo.",
    icono: "sprout",
  },
  {
    slug: "herbicidas",
    nombre: "Herbicidas",
    descripcion: "Control de malezas selectivo y no selectivo.",
    icono: "leaf",
  },
  {
    slug: "fungicidas",
    nombre: "Fungicidas",
    descripcion: "Prevención y control de hongos y enfermedades.",
    icono: "shield",
  },
  {
    slug: "insecticidas",
    nombre: "Insecticidas",
    descripcion: "Manejo de plagas e insectos que afectan el cultivo.",
    icono: "bug",
  },
  {
    slug: "rodenticidas",
    nombre: "Rodenticidas",
    descripcion: "Control de roedores en cultivo, bodega y almacenamiento.",
    icono: "target",
  },
];

export function getCategoria(slug: string) {
  return categorias.find((c) => c.slug === slug);
}
