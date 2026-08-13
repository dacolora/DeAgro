// next/image no antepone basePath automáticamente a los `src` de /public
// cuando images.unoptimized está activo (build estático para GitHub Pages).
// NEXT_PUBLIC_BASE_PATH se define solo en ese workflow; en cualquier otro
// entorno (dev, Vercel) queda vacío y esto no hace nada.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string) {
  return `${BASE_PATH}${path}`;
}
