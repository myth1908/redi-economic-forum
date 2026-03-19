import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "REDI Economic Forum Brussels",
    short_name: "REF",
    description:
      "The premier annual gathering for Roma economic inclusion, social equity, and sustainable prosperity in Europe.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D1117",
    theme_color: "#00BDC0",
    orientation: "portrait",
    categories: ["business", "education"],
    icons: [
      {
        src: "/icons/icon-192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
