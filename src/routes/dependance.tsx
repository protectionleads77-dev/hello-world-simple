import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/cat-dependance.jpg";
import img from "@/assets/cat-dependance.jpg?picture";

export const Route = createFileRoute("/dependance")({
  head: () => ({
    meta: [
      { title: `Assurance Dépendance Senior 2026 — ${SITE.name} | Rente à vie` },
      { name: "description", content: "Assurance dépendance senior : rente mensuelle à vie en cas de perte d'autonomie totale ou partielle, capital équipement et assistance aidants. Devis gratuit personnalisé." },
      { property: "og:title", content: "Assurance Dépendance Senior" },
      { property: "og:description", content: "Rente à vie en cas de perte d'autonomie totale ou partielle." },
      { property: "og:url", content: "/dependance" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/dependance" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            serviceType: "Assurance Dépendance",
            name: "Assurance dépendance senior",
            description: "Rente à vie en cas de perte d'autonomie, capital équipement, assistance aidants.",
            provider: { "@type": "InsuranceAgency", name: SITE.name },
            areaServed: { "@type": "Country", name: "France" },
            audience: { "@type": "PeopleAudience", suggestedMinAge: 55 },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
              { "@type": "ListItem", position: 2, name: "Dépendance", item: "/dependance" },
            ],
          },
        ],
      }),
    }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Dépendance" title="Préservez votre autonomie financière" subtitle="Une rente mensuelle versée à vie pour couvrir les frais d'EHPAD, d'aide à domicile ou d'aménagement du logement." crumbs={[{ label: "Dépendance" }]} />
      <ProductLanding
        title="L'assurance dépendance, un filet de sécurité indispensable"
        intro="Le coût moyen d'un EHPAD en France est de 2 200 €/mois, et l'aide à domicile peut atteindre 3 000 €/mois. L'assurance dépendance verse une rente à vie pour ne pas peser sur vos proches et préserver votre patrimoine."
        image={img}
        quoteType="Assurance dépendance"
        benefits={[
          { title: "Rente versée à vie", desc: "De 300 € à 3 000 €/mois selon la formule choisie." },
          { title: "Dépendance totale ET partielle", desc: "Couverture dès les premiers signes (GIR 4 selon formule)." },
          { title: "Capital équipement", desc: "Jusqu'à 5 000 € pour adapter votre logement." },
          { title: "Services d'assistance", desc: "Aide-ménagère, portage de repas, garde de nuit." },
          { title: "Accompagnement des aidants", desc: "Soutien psychologique et formation pour les proches." },
          { title: "Cotisations garanties", desc: "Tarif fixé à la souscription, non revalorisé avec l'âge." },
        ]}
        coverage={[
          "Rente mensuelle à vie en cas de dépendance totale",
          "Demi-rente en cas de dépendance partielle (GIR 3-4)",
          "Capital équipement immédiat (5 000 €)",
          "Services d'assistance à domicile",
          "Aide juridique et administrative",
          "Accompagnement psychologique des proches",
        ]}
        whyUs={[
          { title: "Diagnostic personnalisé", desc: "Nous évaluons votre besoin de rente selon votre patrimoine." },
          { title: "Sélection rigoureuse", desc: "Uniquement des assureurs solides avec versement garanti." },
          { title: "Suivi famille", desc: "Accompagnement de vos proches en cas de déclenchement." },
        ]}
        faq={[
          { q: "À quel âge souscrire ?", a: "Idéalement entre 55 et 70 ans. Plus tard, les tarifs grimpent et certains assureurs refusent." },
          { q: "Comment est évaluée la dépendance ?", a: "Sur la base de la grille AGGIR (GIR 1 à 6) par un médecin-conseil indépendant." },
          { q: "Et si je ne deviens jamais dépendant ?", a: "Selon les formules, les cotisations peuvent être perdues (assurance) ou récupérées partiellement (épargne dépendance)." },
        ]}
      />

      <section className="container mx-auto px-4 lg:px-8 max-w-4xl py-16 prose prose-lg dark:prose-invert">
        <h2>Assurance dépendance senior : comprendre l'APA, le GIR et la vraie utilité d'un contrat privé</h2>
        <p>La perte d'autonomie touche <strong>1 personne sur 2 après 85 ans</strong> selon la DREES. Le coût réel d'une prise en charge oscille entre <strong>2 200 €/mois en EHPAD (moyenne nationale)</strong> et jusqu'à <strong>4 500 €/mois en établissement médicalisé haut de gamme en Île-de-France</strong>. À domicile, une aide en journée + garde de nuit dépasse fréquemment <strong>3 000 €/mois</strong>. Face à ces montants, les aides publiques couvrent en moyenne 30 à 55 % du reste à charge — le solde pèse sur le patrimoine et sur les enfants.</p>

        <h3>APA, ASH, PCH : ce que couvrent vraiment les aides publiques</h3>
        <p>L'<strong>APA (Allocation Personnalisée d'Autonomie)</strong> est accordée à partir du GIR 4 (autonomie partiellement perdue). Son montant maximum est plafonné à <strong>1 955 €/mois en GIR 1</strong> (dépendance totale) et à <strong>747 €/mois en GIR 4</strong>, avec un ticket modérateur selon vos revenus. L'<strong>ASH (Aide Sociale à l'Hébergement)</strong> peut compléter mais est <em>récupérable sur succession</em> — un point rarement expliqué qui appauvrit les héritiers. Un contrat dépendance privé vise précisément à combler l'écart entre le coût réel et ces aides, tout en préservant l'héritage.</p>

        <h3>La grille AGGIR : les 6 niveaux de perte d'autonomie</h3>
        <p>La grille <strong>AGGIR (Autonomie Gérontologie Groupes Iso-Ressources)</strong> classe la dépendance de GIR 6 (totalement autonome) à GIR 1 (grabataire, assistance permanente). L'évaluation est faite par un médecin-conseil sur 10 activités de la vie quotidienne (se lever, se laver, s'alimenter, s'orienter…). Les contrats d'assurance dépendance déclenchent le versement de la rente à partir du <strong>GIR 3 ou GIR 4 selon la formule</strong> — vérifiez ce point avant toute souscription, car un contrat "GIR 1-2 seulement" ne couvre en réalité que 30 % des situations de perte d'autonomie réellement vécues.</p>

        <h3>Dépendance totale vs partielle : le vrai piège des contrats bon marché</h3>
        <p>Un contrat à 25 €/mois qui ne verse la rente qu'en cas de <strong>dépendance totale (GIR 1-2)</strong> ne se déclenchera statistiquement que dans <strong>1 cas sur 5</strong>. Les formules premium (45-90 €/mois selon l'âge de souscription) versent une <strong>demi-rente dès le GIR 4</strong>, un capital équipement immédiat (jusqu'à 5 000 €) pour financer un lit médicalisé, un monte-escalier ou une salle de bain PMR, et incluent une <strong>assistance aidants</strong> (soutien psychologique, formation, garde de répit).</p>

        <h3>À quel âge souscrire pour ne pas payer trop cher ?</h3>
        <p><strong>Entre 55 et 65 ans</strong>, la cotisation reste modérée (30 à 55 €/mois pour une rente de 1 500 €/mois) et la sélection médicale est légère. À 70 ans, le tarif double. À 75 ans, il triple et beaucoup d'assureurs refusent. La règle : plus vous souscrivez tôt, plus la <strong>cotisation est verrouillée à vie</strong> (contrats à tarif garanti) — un levier d'anticipation particulièrement pertinent pour les jeunes retraités.</p>

        <h3>Cotisations à fonds perdus ou épargne récupérable ?</h3>
        <p>Deux logiques coexistent. L'<strong>assurance dépendance pure</strong> (majorité du marché) fonctionne comme une assurance auto : si vous ne devenez jamais dépendant, les cotisations restent chez l'assureur. La <strong>dépendance en épargne (contrat mixte assurance-vie)</strong> permet de récupérer une partie du capital si la dépendance ne se déclenche pas — cotisation plus élevée, rendement plus faible qu'une assurance-vie classique. Un conseiller Pro-Tection compare les 2 approches sur votre profil patrimonial exact.</p>

        <p className="lead font-medium">👉 Vous avez entre 55 et 70 ans et vous souhaitez protéger votre autonomie sans peser sur vos enfants ? Demandez un chiffrage gratuit : nous comparons 8+ assureurs dépendance et vous présentons les 3 meilleures formules objectives selon votre patrimoine.</p>
      </section>
    </>
  );
}
