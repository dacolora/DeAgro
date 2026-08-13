import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data/site";
import { soluciones } from "@/lib/data/soluciones";
import { productos } from "@/lib/data/productos";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/soluciones",
    "/productos",
    "/marcas",
    "/asesoria",
    "/quienes-somos",
    "/contacto",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const solucionRoutes = soluciones.map((s) => ({
    url: `${SITE.url}/soluciones/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productoRoutes = productos.map((p) => ({
    url: `${SITE.url}/productos/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...solucionRoutes, ...productoRoutes];
}
