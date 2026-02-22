import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prolupus",
    short_name: "Prolupus",
    description:
      "Engineering distributed, evidence-grade communication platforms.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      // İstersen sonra gerçek icon dosyalarını public/ altına ekleriz.
      // Şimdilik placeholder: Next.js bu ikonları aramaz, ama PWA için standart alan.
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
