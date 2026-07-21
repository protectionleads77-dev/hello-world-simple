import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/hero-family.jpg";
import img from "@/assets/hero-family.jpg?picture";

export const Route = createFileRoute("/comparateur-mutuelle")({
  head: () => ({
    meta: [
      { title: `Comparateur Mutuelle 2026 — ${SITE.name} | Meilleure mutuelle santé au meilleur prix` },
      { name: "description", content: "Comparateur mutuelle gratuit : comparez +25 assureurs santé en 2 minutes et trouvez la meilleure mutuelle pas chère adaptée à vos besoins. Devis immédiat, sans engagement." },
      { name: "keywords", content: "comparateur mutuelle, comparateur mutuelle santé, meilleure mutuelle, meilleure mutuelle 2026, comparer mutuelles, classement mutuelle, avis mutuelle, mutuelle la moins chère, mutuelle avec meilleur remboursement, comparatif mutuelle, devis mutuelle, complémentaire santé" },
      { property: "og:title", content: `Comparateur Mutuelle 2026 — ${SITE.name}` },
      { property: "og:description", content: "Comparez +25 mutuelles santé en 2 minutes et économisez jusqu'à 40%." },
      { property: "og:url", content: "/comparateur-mutuelle" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/comparateur-mutuelle" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Comparateur de mutuelle santé", name: "Comparateur Mutuelle", description: "Comparateur indépendant de mutuelles santé en France.", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "Quelle est la meilleure mutuelle santé ?", acceptedAnswer: { "@type": "Answer", text: "Il n'existe pas de meilleure mutuelle universelle : tout dépend de votre âge, de vos besoins (dentaire, optique, hospitalisation) et de votre budget. Notre comparateur analyse +25 assureurs pour vous proposer la formule la plus adaptée." } },
            { "@type": "Question", name: "Le comparateur est-il vraiment gratuit ?", acceptedAnswer: { "@type": "Answer", text: "Oui, la comparaison et le devis sont 100% gratuits et sans engagement." } },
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
      <PageHero eyebrow="Comparateur Mutuelle" title="Comparez les meilleures mutuelles santé 2026" subtitle="+25 assureurs comparés en 2 minutes. Trouvez la meilleure mutuelle pas chère selon votre profil." crumbs={[{ label: "Comparateur Mutuelle" }]} />
      <ProductLanding
        title="Trouvez la meilleure mutuelle au meilleur prix"
        intro="Notre comparateur indépendant analyse en temps réel les offres de plus de 25 assureurs santé. En quelques minutes, vous recevez un classement personnalisé des mutuelles les mieux adaptées à vos besoins et à votre budget."
        image={img}
        quoteType="Comparateur mutuelle"
        benefits={[
          { title: "100% gratuit et indépendant", desc: "Aucun frais, aucun engagement. Nous comparons pour vous, en toute neutralité." },
          { title: "Résultats en 2 minutes", desc: "Un questionnaire simple et un classement instantané des meilleures offres." },
          { title: "Jusqu'à 40% d'économies", desc: "Nos utilisateurs économisent en moyenne 312€/an sur leur cotisation." },
          { title: "+25 assureurs partenaires", desc: "Les plus grandes mutuelles françaises comparées côte à côte." },
          { title: "Devis personnalisé", desc: "Des offres réellement adaptées à votre âge et à vos besoins de santé." },
          { title: "Conseiller expert", desc: "Un expert vous aide à décoder les garanties, sans jargon." },
        ]}
        coverage={[
          "Garanties optique, dentaire et hospitalisation comparées",
          "Niveaux de remboursement de 100% à 400% de la base Sécu",
          "Tarifs mensuels transparents, sans frais cachés",
          "Délais de carence et exclusions clairement indiqués",
          "Options médecines douces et téléconsultation",
          "Formules famille, senior, étudiant, TNS",
        ]}
        whyUs={[
          { title: "Comparaison neutre", desc: "Nous ne favorisons aucun assureur : seul votre intérêt compte." },
          { title: "Données à jour 2026", desc: "Tarifs et garanties actualisés en continu." },
          { title: "Accompagnement humain", desc: "Un conseiller dédié pour finaliser votre choix." },
        ]}
        faq={[
          { q: "Quelle est la meilleure mutuelle santé ?", a: "Cela dépend de votre profil : âge, besoins en dentaire/optique/hospitalisation et budget. Notre comparateur identifie la formule optimale pour vous." },
          { q: "Comment comparer les mutuelles efficacement ?", a: "Comparez les niveaux de remboursement sur vos postes prioritaires, les délais de carence, les plafonds et le rapport garanties/prix — c'est exactement ce que fait notre outil." },
          { q: "Le comparateur engage-t-il à souscrire ?", a: "Non. Vous recevez des devis gratuits et restez totalement libre de souscrire ou non." },
          { q: "Puis-je changer de mutuelle facilement ?", a: "Oui. Depuis la résiliation infra-annuelle, vous pouvez changer après 1 an à tout moment, et nous gérons les démarches pour vous." },
        ]}
      />
    </>
  );
}
