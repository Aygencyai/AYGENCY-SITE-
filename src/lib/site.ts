export const SITE_URL = "https://www.aygency.ai";

// Shared social and AI-answer thumbnail. Pages that set their own openGraph
// replace the root one, so they pass this to keep an image.
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Aygency: AI agents that clear the way for businesses to scale.",
};

/** Search title for insight and answer pages. Keeps the buyer's question
 *  at the front and always ends with the brand, even past 60 characters:
 *  AI answers that cite a page are far more likely to name the brand when
 *  it is in the page title (Reach AI ghost citations study, Oct 2026), and
 *  Google only shortens the displayed title, not the indexed one. */
export function insightSearchTitle(pageTitle: string): string {
  if (/\baygency\b/i.test(pageTitle)) return pageTitle;
  return `${pageTitle} | Aygency`;
}
