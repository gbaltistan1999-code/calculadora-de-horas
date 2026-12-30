/**
 * Renders a JSON-LD block. An array becomes a single @graph, so each page has
 * one script with all of its entities. Data must reflect visible page content.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const json = Array.isArray(data)
    ? {
        "@context": "https://schema.org",
        "@graph": data.map((d) => {
          const { "@context": _context, ...rest } = d as Record<string, unknown>;
          void _context;
          return rest;
        }),
      }
    : data;
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped is safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }}
    />
  );
}
