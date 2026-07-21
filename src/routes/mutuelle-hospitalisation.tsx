import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/cat-hospitalisation.jpg";
import img from "@/assets/cat-hospitalisation.jpg?picture";

export const Route = createFileRoute("/mutuelle-hospitalisation")({
  head: () => ({
    meta: [
      { title: `Mutuelle Hospitalisation — ${SITE.name} | Chambre particulière et dépassements couverts` },
      { name: "description", content: "Mutuelle hospitalisation : chambre particulière, forfait journalier, dépassements d'honoraires et frais hospitaliers pris en charge. Comparez et évitez les mauvaises surprises." },
      { name: "keywords", content: "mutuelle hospitalisation, hospitalisation remboursement, chambre particulière, frais hospitaliers, forfait journalier hospitalier, dépassement d'honoraires, mutuelle hospitalisation seule, remboursement hospitalisation, garantie hospitalisation" },
      { property: "og:title", content: `Mutuelle Hospitalisation — ${SITE.name}` },
      { property: "og:description", content: "Chambre particulière, forfait journalier et dépassements d'honoraires couverts." },
      { property: "og:url", content: "/mutuelle-hospitalisation" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-hospitalisation" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle hospitalisation", name: "Mutuelle Hospitalisation", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "La chambre particulière est-elle remboursée ?", acceptedAnswer: { "@type": "Answer", text: "Pas par la Sécurité sociale. Seule une mutuelle avec garantie hospitalisation prend en charge la chambre particulière, généralement via un forfait journalier (50€ à 120€/jour)." } },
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
      <PageHero eyebrow="Mutuelle Hospitalisation" title="Soyez couvert en cas d'hospitalisation, sans avancer de frais" subtitle="Chambre particulière, forfait journalier et dépassements d'honoraires pris en charge intégralement." crumbs={[{ label: "Mutuelle Hospitalisation" }]} />
      <ProductLanding
        title="Une hospitalisation ne doit pas plomber votre budget"
        intro="Les frais hospitaliers peuvent grimper très vite : chambre particulière, dépassements d'honoraires, forfait journalier. Nos mutuelles hospitalisation prennent tout en charge, avec prise en charge directe et sans avance de frais."
        image={img}
        quoteType="Mutuelle hospitalisation"
        benefits={[
          { title: "Chambre particulière", desc: "Forfait journalier confortable pour votre confort et votre intimité." },
          { title: "Dépassements d'honoraires", desc: "Chirurgiens et anesthésistes couverts jusqu'à 400%." },
          { title: "Forfait journalier hospitalier", desc: "Pris en charge sans limite de durée." },
          { title: "Prise en charge directe", desc: "Aucune avance de frais grâce au tiers payant hospitalier." },
          { title: "Frais d'accompagnant", desc: "Lit et repas d'un proche couverts (option)." },
          { title: "Ambulatoire et maternité", desc: "Chirurgie ambulatoire et frais de maternité inclus." },
        ]}
        coverage={[
          "Chambre particulière (forfait journalier)",
          "Forfait journalier hospitalier illimité",
          "Dépassements d'honoraires chirurgicaux",
          "Frais de séjour et actes techniques",
          "Frais d'accompagnant (lit/repas)",
          "Maternité et chirurgie ambulatoire",
        ]}
        whyUs={[
          { title: "Garantie hospitalisation forte", desc: "Des plafonds élevés là où ça compte vraiment." },
          { title: "Formule hospitalisation seule", desc: "Possibilité de couvrir uniquement l'hospitalisation à petit prix." },
          { title: "Assistance incluse", desc: "Aide à domicile et transport après hospitalisation." },
        ]}
        faq={[
          { q: "La chambre particulière est-elle remboursée ?", a: "Uniquement par la mutuelle, via un forfait journalier (50€ à 120€/jour selon la formule). La Sécu ne la couvre pas." },
          { q: "Qu'est-ce que le forfait journalier hospitalier ?", a: "Une somme forfaitaire (environ 20€/jour) facturée pour couvrir l'hébergement. Nos mutuelles la prennent en charge sans limite de durée." },
          { q: "Les dépassements d'honoraires sont-ils couverts ?", a: "Oui, jusqu'à 400% du tarif de base selon la formule, pour chirurgien et anesthésiste." },
          { q: "Peut-on souscrire une hospitalisation seule ?", a: "Oui, c'est une formule économique idéale si vous êtes déjà bien couvert sur les soins courants." },
        ]}
      />
    </>
  );
}
