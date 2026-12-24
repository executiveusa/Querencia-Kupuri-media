import type { MetadataRoute } from "next"

import { BRAND } from "@/brand.config"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND.name} · Secret Places of Mexico`,
    short_name: BRAND.name,
    description:
      "El lugar donde más te sientes tú mismo. Curated secret places in Mexico that work online and offline without Wi-Fi.",
    start_url: "/es",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: BRAND.colors.film,
    theme_color: BRAND.colors.film,
    lang: "es-MX",
    categories: ["travel", "lifestyle", "navigation"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  }
}
