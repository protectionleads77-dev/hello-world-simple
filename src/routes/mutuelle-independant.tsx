import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/about-advisor.jpg";
import img from "@/assets/about-advisor.jpg?picture";

export const Route = createFileRoute("/mutuelle-independant")({
  head: () => ({
    meta: [
      { title: `Mutuelle TNS & Indépendant 2026 — ${SITE.name} | Loi Madelin` },
      { name: "description", content: "Mutuelle TNS, indépendant et auto-entrepreneur : garanties modulables, déduction loi Madelin et prévoyance intégrée. Comparez 25+ assureurs avec un courtier expert." },
      { property: "og:title", content: `Mutuelle TNS & Indépendant — ${SITE.name}` },
      { property: "og:description", content: "Garanties TNS adaptées et déduction fiscale loi Madelin pour les indépendants." },
      { property: "og:url", content: "/mutuelle-independant" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-independant" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle TNS / indépendant", name: "Mutuelle Indépendant", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "Un auto-entrepreneur peut-il déduire sa mutuelle ?", acceptedAnswer: { "@type": "Answer", text: "Les auto-entrepreneurs au régime micro ne peuvent pas déduire leurs cotisations (abattement forfaitaire). Les autres TNS au réel peuvent déduire via un contrat loi Madelin." } },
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
      <PageHero eyebrow="Mutuelle Indépendant" title="La mutuelle des indépendants, TNS et auto-entrepreneurs" subtitle="Garanties adaptées à votre activité et déduction fiscale loi Madelin pour les TNS au réel." crumbs={[{ label: "Mutuelle Indépendant" }]} />
      <ProductLanding
        title="Une complémentaire santé pensée pour les travailleurs indépendants"
        intro="Artisan, commerçant, profession libérale ou auto-entrepreneur : vous n'avez pas de mutuelle d'entreprise. Nous vous aidons à trouver une couverture adaptée à votre activité, avec l'avantage fiscal loi Madelin pour les TNS imposés au réel."
        image={img}
        quoteType="Mutuelle indépendant / TNS"
        benefits={[
          { title: "Déduction loi Madelin", desc: "Cotisations déductibles du revenu imposable pour les TNS au réel." },
          { title: "Garanties modulables", desc: "Adaptez la couverture à votre métier et à vos besoins." },
          { title: "Indemnités journalières", desc: "Option prévoyance pour compenser une perte de revenu." },
          { title: "Sans questionnaire médical", desc: "Sur de nombreuses formules d'entrée de gamme." },
          { title: "Tiers payant généralisé", desc: "Pas d'avance de frais chez la majorité des praticiens." },
          { title: "Gestion 100% en ligne", desc: "Souscription, remboursements et attestations dématérialisés." },
        ]}
        coverage={[
          "Médecine courante, pharmacie, analyses",
          "Hospitalisation et chambre particulière",
          "Optique, dentaire et audition renforcés",
          "Prévoyance : indemnités journalières (option)",
          "Téléconsultation et assistance pro",
          "Contrat loi Madelin déductible (TNS au réel)",
        ]}
        whyUs={[
          { title: "Experts du statut TNS", desc: "Nous connaissons les spécificités des indépendants et micro-entrepreneurs." },
          { title: "Optimisation fiscale", desc: "Nous calibrons votre contrat Madelin pour maximiser la déduction." },
          { title: "Comparaison ciblée", desc: "+25 assureurs comparés selon votre activité et vos revenus." },
        ]}
        faq={[
          { q: "Un auto-entrepreneur peut-il déduire sa mutuelle ?", a: "Non au régime micro (abattement forfaitaire). Les TNS imposés au réel peuvent déduire via un contrat loi Madelin." },
          { q: "Qu'est-ce que la loi Madelin ?", a: "Un dispositif permettant aux TNS de déduire leurs cotisations santé et prévoyance de leur revenu imposable, dans certaines limites." },
          { q: "Quelle mutuelle pour un indépendant ?", a: "Une formule modulable couvrant vos postes prioritaires, idéalement avec une option prévoyance (indemnités journalières) pour sécuriser vos revenus." },
          { q: "La mutuelle est-elle obligatoire pour un indépendant ?", a: "Non, contrairement aux salariés. Mais elle est vivement recommandée car la Sécu couvre peu l'optique, le dentaire et l'hospitalisation." },
        ]}
      />

      <section className="container mx-auto px-4 lg:px-8 max-w-4xl py-16 prose prose-lg dark:prose-invert">
        <h2>Mutuelle TNS et loi Madelin : ce qu'il faut vraiment savoir en 2026</h2>
        <p>La <strong>loi Madelin</strong> (loi n° 94-126 du 11 février 1994) permet aux Travailleurs Non Salariés imposés au réel — artisan, commerçant, profession libérale, gérant majoritaire de SARL, gérant d'EURL à l'IR — de <strong>déduire leurs cotisations de mutuelle santé, de prévoyance et de retraite complémentaire de leur revenu imposable</strong>. Concrètement, un TNS dans une Tranche Marginale d'Imposition à 30 % qui cotise 1 800 €/an à sa mutuelle Madelin économise <strong>540 € d'impôt réel</strong> chaque année — soit 45 €/mois de cotisation nette après avantage fiscal.</p>

        <h3>Plafond Madelin santé & prévoyance 2026</h3>
        <p>Le plafond global santé + prévoyance est fixé à <strong>3,75 % du bénéfice imposable + 7 % du PASS</strong> (Plafond Annuel de la Sécurité Sociale), dans la limite de <strong>3 % de 8 PASS</strong>. En pratique, pour un revenu professionnel de 60 000 €, la déduction maximale atteint environ <strong>5 500 €/an</strong> — largement supérieure au coût réel d'une mutuelle TNS confortable + une prévoyance solide.</p>

        <h3>Auto-entrepreneur : pourquoi vous ne pouvez pas bénéficier de la loi Madelin</h3>
        <p>Le régime micro-social simplifié applique un <strong>abattement forfaitaire de 34 %, 50 % ou 71 %</strong> sur le chiffre d'affaires pour calculer le revenu imposable. Cet abattement est censé couvrir tous les frais professionnels, y compris la mutuelle. Vous ne pouvez donc pas <em>en plus</em> déduire vos cotisations santé. En revanche, dès que vous basculez au réel (dépassement des seuils micro ou choix volontaire), la loi Madelin devient accessible dès l'année suivante.</p>

        <h3>Prévoyance TNS : la brique oubliée qui compte autant que la santé</h3>
        <p>Un salarié bénéficie d'indemnités journalières Sécu à 50 % du salaire dès le 4e jour d'arrêt maladie. Un TNS, lui, touche <strong>21,60 €/jour maximum</strong> après 7 jours d'attente pour les artisans-commerçants — et rien du tout pour les professions libérales avant la 91e journée d'arrêt (délai passé à 3 jours seulement pour hospitalisation depuis 2024). Une <strong>prévoyance TNS Madelin</strong> comble ce vide avec des indemnités journalières de 50 à 300 €/jour dès le 3e ou 8e jour d'arrêt, un capital décès et une rente invalidité. C'est indissociable d'une mutuelle santé bien pensée pour un indépendant.</p>

        <h3>Comment optimiser en pratique votre couverture TNS ?</h3>
        <ol>
          <li>Faire chiffrer votre TMI réelle et le plafond Madelin non utilisé — nos conseillers le calculent gratuitement.</li>
          <li>Coupler santé + prévoyance en <strong>un seul contrat Madelin</strong> pour maximiser la déduction et simplifier la gestion comptable.</li>
          <li>Choisir une mutuelle TNS <strong>sans questionnaire médical jusqu'à 200 000 € de couverture</strong> pour éviter surprimes ou exclusions.</li>
          <li>Vérifier que le contrat couvre les <strong>frais d'hospitalisation en secteur 2</strong> (dépassements d'honoraires fréquents pour les chirurgiens conventionnés secteur 2).</li>
        </ol>

        <p className="lead font-medium">👉 Vous êtes indépendant, artisan, profession libérale ou gérant de SARL ? Un conseiller Pro-Tection calcule votre déduction Madelin réelle en 10 minutes et vous chiffre l'économie annuelle sur 3 devis comparés.</p>
      </section>
    </>
  );
}
