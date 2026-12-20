import type { Metadata } from "next";
import { SITE_CONFIG } from "./site";

export function pageMetadata(
  path: string,
  fields: Metadata & { title: string; description: string }
): Metadata {
  const { title, description } = fields;
  const url = new URL(path, SITE_CONFIG.url).href;
  const images = [new URL("/opengraph-image", SITE_CONFIG.url).href];
  return {
    ...fields,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      url,
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
