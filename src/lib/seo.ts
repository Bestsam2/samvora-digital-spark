/** Per-page SEO helper for route head(): title, description, Open Graph, canonical. */
export function seo({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: string }) {
  const full = title.includes("Samvora") ? title : `${title} — The Samvora`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
