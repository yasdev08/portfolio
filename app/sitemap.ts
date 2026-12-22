import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/en/", "/signage/"].map((p) => ({ url: `https://yasserm.vercel.app${p}` }));
}
