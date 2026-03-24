import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://stackforge.dev";

  const staticRoutes = [
    "", "/login", "/register",
    "/dashboard", "/courses", "/exercises", "/projects",
    "/quiz", "/roadmap", "/technologies", "/profile", "/settings",
    "/certificates", "/favorites", "/leaderboard",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "daily",
    priority: route === "" ? 1 : route === "/courses" ? 0.9 : 0.7,
  }));
}
