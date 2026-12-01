import type { MetadataRoute } from "next";
import { siteUrl } from "./store";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (process.env.OBO_PRIVATE_PREVIEW === "1") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
