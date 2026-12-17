import { SERVICE_META, SERVICE_TYPES } from "@ns-tours/shared";
import type { MetadataRoute } from "next";
import { businessConfig } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = businessConfig.siteUrl.replace(/\/$/, "");
  const routes = [
    "",
    "/about",
    "/services",
    ...SERVICE_TYPES.map((service) => SERVICE_META[service].href),
    "/careers",
    "/fleet",
    "/contact",
    "/get-quote",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
