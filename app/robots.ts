import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

// Site estático (output: export): o arquivo é gerado no build.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
