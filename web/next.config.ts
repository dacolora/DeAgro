import type { NextConfig } from "next";

// GITHUB_PAGES=true se define solo en el workflow de GitHub Actions
// (.github/workflows/deploy.yml) para generar un export estático servible
// desde https://<usuario>.github.io/DeAgro/. El resto de despliegues
// (Vercel, servidor propio, etc.) usan el modo normal de Next.js.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "DeAgro";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export",
    basePath: `/${repoName}`,
    assetPrefix: `/${repoName}/`,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
