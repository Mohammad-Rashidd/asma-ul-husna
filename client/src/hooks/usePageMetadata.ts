import { useEffect } from "react";

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}

function updateMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
): void {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function usePageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataOptions): void {
  useEffect(() => {
    document.title = title;

    // Standard SEO metadata
    updateMetaTag("name", "description", description);

    updateMetaTag(
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow",
    );

    // Open Graph metadata
    updateMetaTag("property", "og:title", title);
    updateMetaTag("property", "og:description", description);
    updateMetaTag("property", "og:type", "website");

    // Twitter metadata
    updateMetaTag("name", "twitter:card", "summary");
    updateMetaTag("name", "twitter:title", title);
    updateMetaTag("name", "twitter:description", description);

    // Canonical URL: only create it when a production URL is configured.
    const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/$/, "");

    if (siteUrl && path) {
      let canonical = document.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );

      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }

      canonical.href = `${siteUrl}${path}`;
    }
  }, [title, description, path, noIndex]);
}

export default usePageMetadata;
