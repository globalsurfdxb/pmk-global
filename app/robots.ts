import type { MetadataRoute } from "next";

// Site is not public yet: block all crawlers
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
