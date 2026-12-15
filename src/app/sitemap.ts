import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sejukpro.id";
  const routes = ["", "/layanan", "/tentang", "/galeri", "/kontak"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-15",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
