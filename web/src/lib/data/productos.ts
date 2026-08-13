// Catálogo semilla / de ejemplo. Reemplazar por el portafolio real verificado
// de DE AGRO (nombres comerciales, registros ICA, presentaciones y precios)
// antes de publicar en producción. La estructura y el tono de copy siguen las
// reglas del Manual de Mensaje (Sistema Comercial 1.0, sección 11): no se
// afirma stock garantizado ni resultados; todo remite a "consultar
// disponibilidad y precio".
export type Producto = {
  slug: string;
  nombre: string;
  categoriaSlug: string;
  problema: string;
  usos: string[];
  presentaciones: string[];
  advertencia?: string;
  destacado?: boolean;
};

export const productos: Producto[] = [
  {
    slug: "insecticida-cipermetrina",
    nombre: "Insecticida a base de Cipermetrina",
    categoriaSlug: "insecticidas",
    problema: "Control de insectos masticadores y chupadores en follaje.",
    usos: [
      "Aplicación foliar en cultivos afectados por plagas comunes.",
      "Acción de choque para poblaciones establecidas.",
    ],
    presentaciones: ["Envase 100 ml", "Envase 250 ml", "Envase 1 L"],
    advertencia:
      "Uso agrícola. Aplicar siguiendo la dosis de la etiqueta y las medidas de protección personal.",
    destacado: true,
  },
  {
    slug: "insecticida-imidacloprid",
    nombre: "Insecticida sistémico a base de Imidacloprid",
    categoriaSlug: "insecticidas",
    problema: "Control de insectos chupadores con acción sistémica prolongada.",
    usos: ["Aplicación al suelo o foliar según el cultivo.", "Protección de brotes nuevos."],
    presentaciones: ["Envase 100 ml", "Envase 500 ml"],
    advertencia:
      "Uso agrícola. Aplicar siguiendo la dosis de la etiqueta y las medidas de protección personal.",
  },
  {
    slug: "fungicida-mancozeb",
    nombre: "Fungicida a base de Mancozeb",
    categoriaSlug: "fungicidas",
    problema: "Prevención de enfermedades fúngicas foliares.",
    usos: ["Control preventivo en programas de manejo fitosanitario.", "Aplicación foliar periódica."],
    presentaciones: ["Bolsa 500 g", "Bolsa 1 kg"],
    advertencia:
      "Uso agrícola. Aplicar siguiendo la dosis de la etiqueta y las medidas de protección personal.",
    destacado: true,
  },
  {
    slug: "fungicida-clorotalonil",
    nombre: "Fungicida a base de Clorotalonil",
    categoriaSlug: "fungicidas",
    problema: "Control de enfermedades foliares en etapas críticas del cultivo.",
    usos: ["Control preventivo y curativo temprano.", "Rotación con otros fungicidas para manejo de resistencia."],
    presentaciones: ["Envase 250 ml", "Envase 1 L"],
    advertencia:
      "Uso agrícola. Aplicar siguiendo la dosis de la etiqueta y las medidas de protección personal.",
  },
  {
    slug: "herbicida-glifosato",
    nombre: "Herbicida a base de Glifosato",
    categoriaSlug: "herbicidas",
    problema: "Control no selectivo de malezas de hoja ancha y gramíneas.",
    usos: ["Preparación de terreno antes de siembra.", "Control en calles y zonas no cultivadas."],
    presentaciones: ["Envase 1 L", "Envase 5 L"],
    advertencia:
      "Uso agrícola. Producto no selectivo: evitar contacto con el cultivo que se desea proteger.",
    destacado: true,
  },
  {
    slug: "fertilizante-npk-foliar",
    nombre: "Fertilizante foliar NPK completo",
    categoriaSlug: "fertilizantes-nutricion",
    problema: "Refuerzo nutricional foliar en etapas de crecimiento o producción.",
    usos: ["Aplicación foliar en etapas de crecimiento activo.", "Complemento a la fertilización edáfica."],
    presentaciones: ["Envase 250 ml", "Envase 1 L", "Envase 5 L"],
    destacado: true,
  },
  {
    slug: "fertilizante-triple-15",
    nombre: "Fertilizante edáfico Triple 15",
    categoriaSlug: "fertilizantes-nutricion",
    problema: "Nutrición balanceada de fondo para el desarrollo general del cultivo.",
    usos: ["Aplicación al suelo en siembra o desarrollo.", "Mantenimiento nutricional periódico."],
    presentaciones: ["Bulto 25 kg", "Bulto 50 kg"],
  },
  {
    slug: "rodenticida-bloque-parafinado",
    nombre: "Rodenticida en bloque parafinado",
    categoriaSlug: "rodenticidas",
    problema: "Control de roedores en bodega, cultivo y zonas de almacenamiento.",
    usos: ["Ubicación en cebaderos o estaciones de control.", "Manejo en áreas de almacenamiento de insumos o cosecha."],
    presentaciones: ["Bolsa 1 kg", "Bolsa 5 kg"],
    advertencia:
      "Mantener fuera del alcance de niños, animales domésticos y de personas ajenas al control. Usar estaciones cerradas cuando aplique.",
    destacado: true,
  },
];

export function getProducto(slug: string) {
  return productos.find((p) => p.slug === slug);
}

export function getProductosPorCategoria(categoriaSlug: string) {
  return productos.filter((p) => p.categoriaSlug === categoriaSlug);
}

export function getProductosRelacionados(slugs: string[]) {
  return productos.filter((p) => slugs.includes(p.slug));
}
