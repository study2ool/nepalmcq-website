import { useEffect } from "react";

const DEFAULT_ROBOTS =
  "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
const NOINDEX_ROBOTS = "noindex, nofollow";
const DEFAULT_OG_IMAGE = "/images/hero_neb_science_lab_1793528459856.jpg";
const DEFAULT_OG_IMAGE_ALT =
  "Nepal MCQ – Centralized NEB Syllabus, Anatomy Atlas & Practice Platform";

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(
  selector: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string,
) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function resolveAssetUrl(assetPath: string): string {
  if (typeof window === "undefined") return assetPath;
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${window.location.origin}${normalized}`;
}

export function useSEO({
  title,
  description,
  canonicalPath,
  keywords,
  image,
  imageAlt,
  ogType = "website",
  noindex = false,
  jsonLd,
}: SEOProps) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const fullTitle = title.includes("Nepal MCQ")
      ? title
      : `${title} | Nepal MCQ`;
    document.title = fullTitle;

    upsertMeta('meta[name="description"]', "name", "description", description);
    upsertMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      noindex ? NOINDEX_ROBOTS : DEFAULT_ROBOTS,
    );

    if (keywords) {
      upsertMeta('meta[name="keywords"]', "name", "keywords", keywords);
    }

    const resolvedImage = resolveAssetUrl(image || DEFAULT_OG_IMAGE);
    const resolvedAlt = imageAlt || DEFAULT_OG_IMAGE_ALT;

    upsertMeta('meta[property="og:type"]', "property", "og:type", ogType);
    upsertMeta(
      'meta[property="og:title"]',
      "property",
      "og:title",
      fullTitle,
    );
    upsertMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description,
    );
    upsertMeta(
      'meta[property="og:image"]',
      "property",
      "og:image",
      resolvedImage,
    );
    upsertMeta(
      'meta[property="og:image:alt"]',
      "property",
      "og:image:alt",
      resolvedAlt,
    );

    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    upsertMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description,
    );
    upsertMeta(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      resolvedImage,
    );
    upsertMeta(
      'meta[name="twitter:image:alt"]',
      "name",
      "twitter:image:alt",
      resolvedAlt,
    );

    if (typeof window !== "undefined") {
      const canonicalHref = canonicalPath
        ? `${window.location.origin}${canonicalPath}`
        : `${window.location.origin}${window.location.pathname}`;

      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonicalHref);

      upsertMeta(
        'meta[property="og:url"]',
        "property",
        "og:url",
        canonicalHref,
      );
    }

    const scriptId = "dynamic-page-jsonld";
    if (serializedJsonLd) {
      let script = document.getElementById(
        scriptId,
      ) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = serializedJsonLd;

      return () => {
        const el = document.getElementById(scriptId);
        if (el) el.remove();
      };
    } else {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    }
  }, [
    title,
    description,
    canonicalPath,
    keywords,
    image,
    imageAlt,
    ogType,
    noindex,
    serializedJsonLd,
  ]);
}

export default useSEO;
