import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/cat-prevention.jpg";
import img from "@/assets/cat-prevention.jpg?picture";

export const Route = createFileRoute("/mutuelle-dentaire")({
  head: () => ({
    meta: [
      { title: `Mutuelle Dentaire — ${SITE.name} | Implants, couronnes et orthodontie remboursés` },
      { name: "description", content: "Mutuelle dentaire avec remboursement jusqu'à 400% : implants, couronnes, prothèses et orthodontie adulte. Comparez les meilleures garanties dentaires et réduisez votre reste à charge." },
      { name: "keywords", content: "mutuelle dentaire, remboursement implant dentaire, implant dentaire prix, couronne dentaire, appareil dentaire adulte, orthodontie adulte, prothèse dentaire, devis implant, soins dentaires remboursement, mutuelle implant dentaire, meilleure mutuelle dentaire, 100% santé dentaire" },
      { property: "og:title", content: `Mutuelle Dentaire — ${SITE.name}` },
      { property: "og:description", content: "Implants, couronnes et orthodontie remboursés jusqu'à 400% de la base Sécu." },
      { property: "og:url", content: "/mutuelle-dentaire" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-dentaire" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle dentaire", name: "Mutuelle Dentaire", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "Quelle mutuelle rembourse les implants dentaires ?", acceptedAnswer: { "@type": "Answer", text: "Les implants ne sont pas remboursés par la Sécurité sociale. Il faut une mutuelle dentaire renforcée offrant un forfait implant (souvent 300€ à 600€ par implant) ou un remboursement en pourcentage élevé." } },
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
      <PageHero eyebrow="Mutuelle Dentaire" title="Des soins dentaires enfin bien remboursés" subtitle="Implants, couronnes, prothèses et orthodontie adulte : réduisez fortement votre reste à charge." crumbs={[{ label: "Mutuelle Dentaire" }]} />
      <ProductLanding
        title="Arrêtez de payer vos soins dentaires plein pot"
        intro="Le dentaire est l'un des postes les plus coûteux et les moins remboursés par la Sécurité sociale. Nos mutuelles dentaires renforcées prennent en charge les implants, couronnes, bridges et l'orthodontie adulte jusqu'à 400% du tarif de base."
        image={img}
        quoteType="Mutuelle dentaire"
        benefits={[
          { title: "Implants remboursés", desc: "Forfait implant dédié, non pris en charge par la Sécu." },
          { title: "Jusqu'à 400% sur les prothèses", desc: "Couronnes, bridges et prothèses fortement couverts." },
          { title: "Orthodontie adulte", desc: "Une prise en charge rare, disponible dans nos formules haut de gamme." },
          { title: "100% Santé dentaire", desc: "Zéro reste à charge sur le panier de soins conventionné." },
          { title: "Pas d'avance de frais", desc: "Tiers payant chez la plupart des dentistes partenaires." },
          { title: "Forfaits revalorisés", desc: "Des plafonds qui augmentent avec l'ancienneté du contrat." },
        ]}
        coverage={[
          "Implants dentaires (forfait dédié)",
          "Couronnes, bridges et prothèses",
          "Orthodontie adulte et enfant",
          "Soins conservateurs et endodontie",
          "Parodontologie (option)",
          "100% Santé : zéro reste à charge sur le panier conventionné",
        ]}
        whyUs={[
          { title: "Spécialistes du dentaire", desc: "Nous comparons les meilleurs forfaits implant et prothèse du marché." },
          { title: "Devis dentaire décrypté", desc: "Un conseiller analyse votre devis dentiste et calcule votre remboursement." },
          { title: "Sans délai excessif", desc: "Formules à délai de carence réduit sur le dentaire." },
        ]}
        faq={[
          { q: "Quelle mutuelle rembourse les implants dentaires ?", a: "Une mutuelle dentaire renforcée avec forfait implant. La Sécu ne rembourse pas l'implant : le forfait mutuelle (300€ à 600€/implant) fait la différence." },
          { q: "Combien coûte un implant dentaire ?", a: "En moyenne 1 500€ à 2 500€ par implant, couronne comprise. Une bonne mutuelle réduit fortement ce reste à charge." },
          { q: "Y a-t-il un délai de carence sur le dentaire ?", a: "Souvent 3 à 6 mois sur les prothèses et implants. Nous privilégions les formules à carence réduite." },
          { q: "L'orthodontie adulte est-elle remboursée ?", a: "Pas par la Sécu, mais nos formules haut de gamme prévoient un forfait orthodontie adulte." },
        ]}
      />
    </>
  );
}
