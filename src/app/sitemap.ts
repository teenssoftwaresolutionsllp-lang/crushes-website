import type { MetadataRoute } from "next";

const BASE_URL = "https://crushzo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/gold",
    "/support",
    "/download",
    "/privacy-policy",
    "/terms-of-use",
    "/safety-guidelines",
    "/hiring-scam-notice",
    "/child-safety",
    "/report-vulnerability",
  ];

  const lastModified = new Date("2026-12-03");

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/gold" || route === "/download" ? 0.9 : 0.7,
  }));
}
