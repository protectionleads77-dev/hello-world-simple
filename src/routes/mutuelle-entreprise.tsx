import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/about-advisor.jpg";
import img from "@/assets/about-advisor.jpg?picture";

export const Route = createFileRoute("/mutuelle-entreprise")({
  head: () => ({
    meta: [
      { title: `Mutuelle Entreprise Obligatoire — ${SITE.name} | Contrat collectif santé` },
      { name: "description", content: "Mutuelle entreprise obligatoire : mettez en place un contrat collectif santé conforme (loi ANI), avantageux fiscalement et attractif pour vos salariés. Devis employeur gratuit." },
      { name: "keywords", content: "mutuelle entreprise, mutuelle entreprise obligatoire, mutuelle salarié, mutuelle employeur, contrat collectif santé, mutuelle collective, avantages salariés, loi ANI, mutuelle TPE PME, complémentaire santé entreprise, devis mutuelle entreprise" },
      { property: "og:title", content: `Mutuelle Entreprise Obligatoire — ${SITE.name}` },
      { property: "og:description", content: "Contrat collectif santé conforme, fiscalement avantageux et attractif pour vos équipes." },
      { property: "og:url", content: "/mutuelle-entreprise" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-entreprise" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle entreprise collective", name: "Mutuelle Entreprise", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" }, audience: { "@type": "BusinessAudience", name: "Employeurs TPE/PME" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "La mutuelle d'entreprise est-elle obligatoire ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Depuis la loi ANI de 2016, tout employeur du privé doit proposer une complémentaire santé collective et financer au moins 50% de la cotisation." } },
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
      <PageHero eyebrow="Mutuelle Entreprise" title="La mutuelle collective conforme et attractive pour vos salariés" subtitle="Contrat collectif santé obligatoire (loi ANI), optimisé fiscalement et négocié au meilleur tarif." crumbs={[{ label: "Mutuelle Entreprise" }]} />
      <ProductLanding
        title="Une mutuelle d'entreprise qui protège vos équipes et votre budget"
        intro="Depuis la loi ANI, la complémentaire santé collective est obligatoire. Nous vous accompagnons pour mettre en place un contrat conforme, avec des garanties attractives pour vos salariés et une cotisation optimisée pour l'employeur."
        image={img}
        quoteType="Mutuelle entreprise"
        benefits={[
          { title: "100% conforme loi ANI", desc: "Contrat responsable, panier de soins minimum et 50% employeur respectés." },
          { title: "Avantages fiscaux et sociaux", desc: "Cotisations déductibles et exonérées de charges dans les limites légales." },
          { title: "Marque employeur renforcée", desc: "Un avantage salarié qui améliore l'attractivité et la fidélisation." },
          { title: "Gestion simplifiée", desc: "Affiliations, radiations et DSN pilotées avec vous." },
          { title: "Garanties modulables", desc: "Base obligatoire + options facultatives pour les salariés." },
          { title: "Extension famille", desc: "Possibilité de couvrir conjoints et enfants à tarif préférentiel." },
        ]}
        coverage={[
          "Panier de soins minimum légal garanti",
          "Hospitalisation et forfait journalier",
          "Optique et dentaire renforcés (100% Santé)",
          "Médecine courante et pharmacie",
          "Options surcomplémentaire pour les cadres",
          "Prévoyance collective en complément (option)",
        ]}
        whyUs={[
          { title: "Expertise TPE/PME", desc: "Des solutions adaptées de 1 à 250 salariés." },
          { title: "Négociation groupée", desc: "Des tarifs collectifs auprès de +25 assureurs." },
          { title: "Interlocuteur unique", desc: "Un conseiller entreprise dédié de la mise en place au suivi." },
        ]}
        faq={[
          { q: "La mutuelle d'entreprise est-elle obligatoire ?", a: "Oui, pour tous les employeurs du privé depuis la loi ANI. L'employeur finance au minimum 50% de la cotisation." },
          { q: "Quel budget pour l'employeur ?", a: "Il dépend de l'effectif et des garanties. Nous chiffrons gratuitement votre contrat collectif selon votre profil d'entreprise." },
          { q: "Un salarié peut-il refuser la mutuelle collective ?", a: "Uniquement dans des cas de dispense précis (CDD court, temps partiel, couverture par ailleurs, etc.)." },
          { q: "Peut-on couvrir la famille des salariés ?", a: "Oui, en option obligatoire ou facultative selon votre choix, souvent à tarif préférentiel." },
        ]}
      />
    </>
  );
}
