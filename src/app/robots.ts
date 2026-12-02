import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://neuronixsolutions.com/sitemap.xml",
    host: "https://neuronixsolutions.com",
  };
}
