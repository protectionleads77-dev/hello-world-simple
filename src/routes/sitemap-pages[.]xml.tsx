// Static pages sub-sitemap (includes local city landing pages).
import { createFileRoute } from "@tanstack/react-router";
import { LOCAL_COMBOS } from "@/lib/localSeo";

const STATIC_PATHS = [
  "/", "/comparateur-mutuelle", "/assurance-sante", "/mutuelle-pas-chere",
  "/mutuelle-entreprise", "/mutuelle-dentaire", "/mutuelle-optique",
  "/mutuelle-hospitalisation", "/mutuelle-famille", "/mutuelle-independant",
  "/a-propos", "/contact", "/assurance-emprunteur",
  "/prevoyance", "/dependance", "/devis", "/devis-assurance-gratuit", "/faq", "/temoignages",
  "/partenaires", "/blog",
  "/mentions-legales", "/politique-confidentialite", "/cookies",
];

const LOCAL_PATHS = LOCAL_COMBOS.map((c) => `/mutuelle/${c.offre}/${c.ville}`);

export const Route = createFileRoute("/sitemap-pages.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const base = `${url.protocol}//${url.host}`;
        const today = new Date().toISOString().split("T")[0];

        const all = [...STATIC_PATHS, ...LOCAL_PATHS];

        const urls = all.map((p) => {
          const legal = p === "/mentions-legales" || p === "/politique-confidentialite" || p === "/cookies";
          const local = p.startsWith("/mutuelle/");
          const changefreq = p === "/" ? "daily" : p === "/blog" ? "daily" : legal ? "yearly" : local ? "monthly" : "weekly";
          const priority = p === "/" ? "1.0" : legal ? "0.3" : local ? "0.7" : "0.8";
          return { loc: base + p, lastmod: today, changefreq, priority };
        });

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
