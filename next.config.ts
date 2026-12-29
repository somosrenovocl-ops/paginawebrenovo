import type { NextConfig } from "next";

// Precio con que parte el HTML; después el navegador lo ajusta según la fecha (src/lib/precios.ts)
const hoyChile = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const nextConfig: NextConfig = {
  env: { LANZAMIENTO_AL_CONSTRUIR: hoyChile <= "2026-12-31" ? "si" : "no" },
  // Sitio estático: `npm run build` deja todo en /out y Cloudflare lo sirve tal cual (sin servidor).
  // Por eso no hay rutas de API aquí: los pagos y el contacto los atiende la plataforma (src/lib/plataforma.ts).
  output: "export",
  // Cloudflare: las imágenes se sirven tal cual; súbelas ya optimizadas (WebP o JPG, ~1600 px, < 200 KB)
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
