import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: "https://ryukhere.pages.dev", lastModified: "2026-12-29" }];
}