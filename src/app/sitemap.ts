import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/business";
import { SERVICES } from "@/content/services";
import { SALEM_AREAS } from "@/content/areas";
import { GUIDES } from "@/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/emergency-electrician-salem",
    "/services",
    "/projects",
    "/pricing",
    "/about",
    "/contact",
    "/guides",
    "/privacy-policy",
    "/warranty-terms",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/emergency-electrician-salem" ? 0.9 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const areaRoutes = SALEM_AREAS.map((area) => ({
    url: `${SITE_URL}/service-areas/${area.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const guideRoutes = GUIDES.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes, ...guideRoutes];
}
