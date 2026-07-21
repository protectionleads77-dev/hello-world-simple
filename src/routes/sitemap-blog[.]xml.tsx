// Blog articles sub-sitemap.
import { createFileRoute } from "@tanstack/react-router";
import { ARTICLES } from "@/lib/blog-data";

export const Route = createFileRoute("/sitemap-blog.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const base = `${url.protocol}//${url.host}`;

        const urls = ARTICLES.map((a) => ({
          loc: `${base}/blog/${a.slug}`,
          lastmod: a.updatedAt.split("T")[0],
          changefreq: "monthly",
          priority: "0.6",
        }));

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority><xhtml:link rel="alternate" hreflang="fr-FR" href="${u.loc}"/></url>`).join("\n")}
</urlset>`;

        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
