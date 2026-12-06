import type { Metadata } from "next";

/** Single source for the canonical origin. Override per environment; `metadataBase` is set from it in the root layout. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cadence.work";
export const SITE_NAME = "Cadence";
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Cadence" };

/** Per-route metadata with title, description, canonical and OG/Twitter kept in step. */
export function pageMeta(opts: { title?: string; description: string; path: string; noindex?: boolean }): Metadata {
  const full = opts.title ? `${opts.title} — ${SITE_NAME}` : `${SITE_NAME} — A reflective instrument for working life`;
  return {
    title: opts.title ? opts.title : { absolute: full },
    description: opts.description,
    alternates: { canonical: opts.path },
    robots: opts.noindex ? { index: false, follow: false } : undefined,
    openGraph: { title: full, description: opts.description, url: opts.path, siteName: SITE_NAME, type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description: opts.description, images: [OG_IMAGE.url] },
  };
}
