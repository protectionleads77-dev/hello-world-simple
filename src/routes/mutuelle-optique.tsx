import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/cat-bien-vieillir.jpg";
import img from "@/assets/cat-bien-vieillir.jpg?picture";

export const Route = createFileRoute("/mutuelle-optique")({
  head: () => ({
    meta: [
      { title: `Mutuelle Optique — ${SITE.name} | Lunettes, verres et lentilles remboursés` },
      { name: "description", content: "Mutuelle optique avec les meilleures garanties : lunettes, verres progressifs, lentilles et chirurgie réfractive remboursés. Comparez et profitez du 100% Santé optique." },
      { name: "keywords", content: "mutuelle optique, lunettes remboursement, remboursement lunettes, lentilles remboursement, meilleures garanties optiques, mutuelle lunettes, verres progressifs remboursement, chirurgie réfractive, 100% santé optique, forfait optique mutuelle" },
      { property: "og:title", content: `Mutuelle Optique — ${SITE.name}` },
      { property: "og:description", content: "Lunettes, verres progressifs et lentilles remboursés. Profitez du 100% Santé." },
      { property: "og:url", content: "/mutuelle-optique" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-optique" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle optique", name: "Mutuelle Optique", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "Quelle mutuelle rembourse le mieux les lunettes ?", acceptedAnswer: { "@type": "Answer", text: "Les meilleures mutuelles optiques offrent un forfait lunettes de 200€ à 500€ tous les 2 ans (voire 1 an pour les enfants ou évolution de la vue), en plus du 100% Santé." } },
          ] },
        ],
      }),
    }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Mutuelle Optique" title="Vos lunettes et lentilles enfin bien remboursées" subtitle="Verres progressifs, montures, lentilles et chirurgie réfractive : les meilleures garanties optiques du marché." crumbs={[{ label: "Mutuelle Optique" }]} />
      <ProductLanding
        title="Une mutuelle optique qui couvre vraiment vos besoins visuels"
        intro="La Sécurité sociale rembourse très peu l'optique. Nos mutuelles optiques proposent des forfaits généreux pour vos lunettes, verres progressifs et lentilles, et prennent même en charge la chirurgie réfractive selon la formule."
        image={img}
        quoteType="Mutuelle optique"
        benefits={[
          { title: "Forfait lunettes généreux", desc: "De 200€ à 500€ selon la formule, montures + verres." },
          { title: "Verres progressifs couverts", desc: "Prise en charge renforcée des verres complexes." },
          { title: "Lentilles remboursées", desc: "Forfait annuel pour les lentilles, y compris non prises en charge par la Sécu." },
          { title: "Chirurgie réfractive", desc: "Forfait myopie / presbytie sur les formules premium." },
          { title: "100% Santé optique", desc: "Zéro reste à charge sur le panier de soins conventionné." },
          { title: "Renouvellement adapté", desc: "Forfait renouvelable plus vite en cas d'évolution de la vue." },
        ]}
        coverage={[
          "Montures et verres (simples et progressifs)",
          "Lentilles de contact (forfait annuel)",
          "Chirurgie réfractive (myopie, presbytie)",
          "100% Santé : équipements sans reste à charge",
          "Renouvellement anticipé pour les enfants",
          "Lunettes de soleil correctrices (option)",
        ]}
        whyUs={[
          { title: "Comparatif optique dédié", desc: "Nous comparons les forfaits lunettes et lentilles de +25 assureurs." },
          { title: "Tiers payant opticien", desc: "Pas d'avance de frais chez les opticiens partenaires." },
          { title: "Conseil sur-mesure", desc: "Un expert cale votre forfait sur vos besoins réels." },
        ]}
        faq={[
          { q: "Quelle mutuelle rembourse le mieux les lunettes ?", a: "Celle offrant le forfait le plus élevé sur vos verres (progressifs si besoin) plus le 100% Santé. Nos meilleures formules montent jusqu'à 500€." },
          { q: "Les lentilles sont-elles remboursées ?", a: "Oui, via un forfait annuel dédié, même pour les lentilles non prises en charge par la Sécurité sociale." },
          { q: "Tous les combien puis-je changer de lunettes ?", a: "En général tous les 2 ans, mais plus souvent pour les enfants ou en cas d'évolution de la correction." },
          { q: "La chirurgie des yeux est-elle couverte ?", a: "Oui sur nos formules premium, via un forfait chirurgie réfractive par œil." },
        ]}
      />
    </>
  );
}
