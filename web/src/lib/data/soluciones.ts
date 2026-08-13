export type Solucion = {
  slug: string;
  titulo: string;
  resumen: string;
  categoriaSlug: string;
  problema: string;
  contexto: string;
  opciones: string[];
  productosSlugs: string[];
  whatsappContext: string;
};

export const soluciones: Solucion[] = [
  {
    slug: "control-plagas",
    titulo: "Controlar plagas",
    resumen: "Insectos y plagas que atacan hojas, raíz o fruto.",
    categoriaSlug: "insecticidas",
    problema:
      "Tu cultivo tiene presencia de insectos que están afectando hojas, tallos, raíz o fruto y necesitas frenar el daño antes de que se extienda.",
    contexto:
      "El control de plagas depende del tipo de insecto, el cultivo y la etapa en la que se encuentra. No todas las plagas se controlan con el mismo producto, por eso antes de recomendar buscamos entender qué está pasando en tu cultivo.",
    opciones: [
      "Identificar la plaga y el nivel de afectación.",
      "Definir si el control debe ser preventivo o de choque.",
      "Buscar la alternativa adecuada entre varias marcas disponibles.",
      "Confirmar dosis, presentación y forma de aplicación.",
    ],
    productosSlugs: ["insecticida-cipermetrina", "insecticida-imidacloprid"],
    whatsappContext: "Necesito ayuda para controlar una plaga en mi cultivo.",
  },
  {
    slug: "control-hongos-enfermedades",
    titulo: "Controlar hongos y enfermedades",
    resumen: "Manchas, pudrición, marchitez y otras enfermedades del cultivo.",
    categoriaSlug: "fungicidas",
    problema:
      "Notas manchas, pudrición, marchitez u otro síntoma de enfermedad en tu cultivo y necesitas controlarlo antes de perder la producción.",
    contexto:
      "Las enfermedades fúngicas avanzan rápido cuando hay humedad y temperatura favorables. Un diagnóstico correcto evita aplicar el producto equivocado y perder tiempo mientras la enfermedad avanza.",
    opciones: [
      "Identificar el tipo de enfermedad o síntoma visible.",
      "Definir manejo preventivo o curativo según el estado del cultivo.",
      "Comparar alternativas multimarca según ingrediente activo.",
      "Confirmar disponibilidad y presentación adecuada para tu volumen.",
    ],
    productosSlugs: ["fungicida-mancozeb", "fungicida-clorotalonil"],
    whatsappContext: "Necesito ayuda para controlar hongos o enfermedades en mi cultivo.",
  },
  {
    slug: "control-malezas",
    titulo: "Controlar malezas",
    resumen: "Maleza que compite por agua, luz y nutrientes con tu cultivo.",
    categoriaSlug: "herbicidas",
    problema:
      "La maleza está compitiendo con tu cultivo por agua, luz y nutrientes, y necesitas un control efectivo sin afectar la planta que quieres proteger.",
    contexto:
      "El control de malezas puede ser selectivo o no selectivo según el cultivo y el momento de aplicación. Elegir mal el herbicida puede dañar el cultivo, por eso la recomendación depende de tu caso específico.",
    opciones: [
      "Identificar el tipo de maleza y el cultivo a proteger.",
      "Definir si se necesita control selectivo o no selectivo.",
      "Buscar la alternativa adecuada entre varias marcas.",
      "Confirmar época y forma de aplicación.",
    ],
    productosSlugs: ["herbicida-glifosato"],
    whatsappContext: "Necesito ayuda para controlar malezas en mi cultivo.",
  },
  {
    slug: "nutricion-cultivo",
    titulo: "Mejorar la nutrición del cultivo",
    resumen: "Fertilización edáfica y foliar según la etapa del cultivo.",
    categoriaSlug: "fertilizantes-nutricion",
    problema:
      "Tu cultivo necesita un refuerzo nutricional, ya sea por etapa de crecimiento, deficiencia visible o para mejorar rendimiento.",
    contexto:
      "La nutrición correcta depende del cultivo, la etapa (crecimiento, floración, llenado) y el tipo de suelo. Buscamos la combinación de nutrientes que realmente responda a esa necesidad.",
    opciones: [
      "Identificar la etapa del cultivo y el objetivo (crecimiento, floración, producción).",
      "Revisar si hay síntomas de deficiencia nutricional.",
      "Comparar alternativas edáficas y foliares disponibles.",
      "Confirmar dosis y forma de aplicación según tu volumen.",
    ],
    productosSlugs: ["fertilizante-npk-foliar", "fertilizante-triple-15"],
    whatsappContext: "Necesito asesoría sobre nutrición para mi cultivo.",
  },
  {
    slug: "control-roedores",
    titulo: "Controlar roedores",
    resumen: "Roedores en cultivo, bodega o zonas de almacenamiento.",
    categoriaSlug: "rodenticidas",
    problema:
      "Tienes presencia de roedores afectando el cultivo, la bodega o el área de almacenamiento y necesitas controlarlos de forma segura y efectiva.",
    contexto:
      "El control de roedores depende del espacio (campo abierto, bodega, zona cercana a personas o animales) y del nivel de infestación. La forma de presentación del producto cambia según ese contexto.",
    opciones: [
      "Identificar la zona afectada y el nivel de infestación.",
      "Definir la presentación adecuada según el espacio (bloque, cebo, grano).",
      "Buscar la alternativa adecuada entre varias marcas.",
      "Recomendar manejo seguro si hay personas o animales cerca.",
    ],
    productosSlugs: ["rodenticida-bloque-parafinado"],
    whatsappContext: "Necesito ayuda para controlar roedores.",
  },
];

export function getSolucion(slug: string) {
  return soluciones.find((s) => s.slug === slug);
}
