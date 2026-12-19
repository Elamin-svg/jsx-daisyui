import type { APIRoute } from "astro";
import { blockCategories } from "@/lib/blocks";
import { docs } from "@/lib/docs";
import { solidDocIds } from "@/lib/framework";

const BASE_URL = "https://jsx-daisyui.com";

const entries = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/blocks", changeFrequency: "weekly", priority: 0.9 },
  ...blockCategories.map((category) => ({
    path: `/blocks/${category.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  })),
  ...docs.map((doc) => ({
    path: doc.slug,
    changeFrequency: "monthly",
    priority: doc.group === "get-started" ? 0.8 : 0.7,
  })),
  ...[...solidDocIds].map((id) => ({
    path: `/docs/solid/${id}`,
    changeFrequency: "monthly",
    priority: 0.6,
  })),
];

export const GET: APIRoute = () => {
  const urls = entries.map(
    ({ path, changeFrequency, priority }) =>
      `<url>\n<loc>${BASE_URL}${path}</loc>\n<changefreq>${changeFrequency}</changefreq>\n<priority>${priority}</priority>\n</url>`,
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
