import type { Metadata } from "next";

/** Single source for the canonical origin. Override per environment; `metadataBase` is set from it in the root layout. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cadence.work";
export const SITE_NAME = "Cadence";
/** Sub-path the site is served from (e.g. "/cadencedemo" on GitHub Pages). Empty at a domain root. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Prefix a root-relative path with the base path; metadata URLs are not auto-prefixed by Next. */
export const withBase = (p: string) => (p === "/" ? BASE_PATH + "/" : BASE_PATH + p);
const OG_IMAGE = { url: withBase("/og-image.png"), width: 1200, height: 630, alt: "Cadence" };

/** Per-route metadata with title, description, canonical and OG/Twitter kept in step. */
export function pageMeta(opts: { title?: string; description: string; path: string; noindex?: boolean }): Metadata {
  const full = opts.title ? `${opts.title} — ${SITE_NAME}` : `${SITE_NAME} — A reflective instrument for working life`;
  return {
    title: opts.title ? opts.title : { absolute: full },
    description: opts.description,
    alternates: { canonical: withBase(opts.path) },
    robots: opts.noindex ? { index: false, follow: false } : undefined,
    openGraph: { title: full, description: opts.description, url: withBase(opts.path), siteName: SITE_NAME, type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description: opts.description, images: [OG_IMAGE.url] },
  };
}
