import type { MetadataRoute } from "next";
import { projects, casePath } from "@/data/catalog";
import { worlds, domainPath } from "@/data/domains";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://vimal-sanjay-three-dimensions.heatedlime4.chatgpt.site";
  return [
    "",
    "/about",
    "/work",
    "/expertise",
    "/experience",
    "/resume",
    "/contact",
    ...worlds.flatMap((w) => [
      domainPath(w.id),
      ...w.categories.map((c) => domainPath(w.id) + "/" + c.slug),
    ]),
    ...projects.map(casePath),
  ].map((path) => ({ url: origin + path + "/" }));
}
