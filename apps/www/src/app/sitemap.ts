import type { MetadataRoute } from "next";
import { blockCategories } from "@/lib/blocks";
import { docs } from "@/lib/docs";
import { solidDocIds } from "@/lib/framework";

const BASE_URL = "https://jsx-daisyui.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/blocks`, changeFrequency: "weekly", priority: 0.9 },
    ...blockCategories.map((category) => ({
      url: `${BASE_URL}/blocks/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...docs.map((doc) => ({
      url: `${BASE_URL}${doc.slug}`,
      changeFrequency: "monthly" as const,
      priority: doc.group === "get-started" ? 0.8 : 0.7,
    })),
    ...[...solidDocIds].map((id) => ({
      url: `${BASE_URL}/docs/solid/${id}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
