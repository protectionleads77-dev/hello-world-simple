import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/cat-emprunteur.jpg";
import img from "@/assets/cat-emprunteur.jpg?picture";

export const Route = createFileRoute("/assurance-emprunteur")({
  head: () => ({
    meta: [
      { title: `Assurance Emprunteur Senior — ${SITE.name} | Économisez jusqu'à 15 000€` },
      { name: "description", content: "Assurance emprunteur après 50, 60, 65 ans : économisez jusqu'à 15 000€ sur votre prêt immobilier grâce à la loi Lemoine. Devis délégation d'assurance gratuit en 2 min." },
      { name: "keywords", content: "assurance emprunteur senior, loi Lemoine, délégation d'assurance emprunteur, assurance prêt immobilier senior" },
      { property: "og:title", content: "Assurance Emprunteur Senior" },
      { property: "og:description", content: "Loi Lemoine : changez d'assurance emprunteur à tout moment et économisez." },
      { property: "og:url", content: "/assurance-emprunteur" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/assurance-emprunteur" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            serviceType: "Assurance Emprunteur Senior",
            name: "Assurance emprunteur après 50 ans",
            description: "Assurance de prêt immobilier pour seniors : loi Lemoine, économies jusqu'à 15 000 €, garanties renforcées.",
            provider: { "@type": "InsuranceAgency", name: SITE.name },
            areaServed: { "@type": "Country", name: "France" },
            audience: { "@type": "PeopleAudience", suggestedMinAge: 50 },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
              { "@type": "ListItem", position: 2, name: "Assurance Emprunteur", item: "/assurance-emprunteur" },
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
      <PageHero eyebrow="Emprunteur" title="Économisez sur votre assurance de prêt" subtitle="Loi Lemoine : changez quand vous voulez et économisez jusqu'à 15 000 € sur la durée totale de votre crédit." crumbs={[{ label: "Assurance Emprunteur" }]} />
      <ProductLanding
        title="L'assurance emprunteur qui s'adapte aux seniors"
        intro="Depuis la loi Lemoine de 2022, vous pouvez résilier votre assurance de prêt à tout moment. Pour les seniors, c'est l'opportunité de diviser par 2 ou 3 le coût de votre couverture, sans toucher à votre crédit."
        image={img}
        quoteType="Assurance emprunteur"
        benefits={[
          { title: "Loi Lemoine", desc: "Changez d'assurance à tout moment, sans frais, sans pénalité." },
          { title: "Sans questionnaire jusqu'à 200k€", desc: "Pour les crédits ≤200k€ remboursés avant 60 ans." },
          { title: "Économies jusqu'à 65%", desc: "Sur la cotisation par rapport à l'assurance bancaire." },
          { title: "Couverture renforcée", desc: "Décès, PTIA, IPT, ITT, perte d'emploi optionnelle." },
          { title: "Acceptation 80 ans", desc: "Garanties maintenues jusqu'à 80, voire 85 ans selon assureur." },
          { title: "Process simplifié", desc: "Nous gérons tous les courriers à votre banque, à votre place." },
        ]}
        coverage={[
          "Décès toutes causes",
          "Perte Totale et Irréversible d'Autonomie (PTIA)",
          "Invalidité Permanente Totale (IPT) et Partielle (IPP)",
          "Incapacité Temporaire de Travail (ITT)",
          "Garantie maladies redoutées (cancer, AVC, infarctus)",
          "Prise en charge des affections de longue durée (ALD)",
        ]}
        whyUs={[
          { title: "Analyse comparative", desc: "Nous chiffrons votre économie potentielle dès l'appel." },
          { title: "Gestion clé en main", desc: "Lettres de résiliation, équivalence de garanties, négociation banque." },
          { title: "Conseil indépendant", desc: "+15 assureurs spécialisés, nous choisissons selon votre profil santé." },
        ]}
        faq={[
          { q: "Puis-je changer même si mon prêt date d'avant 2022 ?", a: "Oui, la loi Lemoine s'applique à tous les contrats en cours, quelle que soit la date de souscription." },
          { q: "Quelle économie peut-on espérer ?", a: "En moyenne entre 5 000 € et 15 000 € sur la durée résiduelle du prêt pour un emprunteur de +55 ans." },
          { q: "La banque peut-elle refuser ?", a: "Non, dès lors que le nouveau contrat présente une équivalence de garanties. La banque a 10 jours pour répondre." },
        ]}
      />

      <section className="container mx-auto px-4 lg:px-8 max-w-4xl py-16 prose prose-lg dark:prose-invert">
        <h2>Assurance emprunteur senior : ce que change la loi Lemoine après 55 ans</h2>
        <p>La <strong>loi Lemoine du 28 février 2022</strong> a supprimé toutes les fenêtres de résiliation historiques (Hamon, Bourquin). Depuis, tout emprunteur — quel que soit son âge — peut résilier son assurance de prêt immobilier <strong>à n'importe quel moment</strong>, sans frais, sans pénalité et sans justification. Pour les emprunteurs de plus de 55 ans, c'est le levier d'économie le plus important sur un crédit en cours : la cotisation bancaire représente en moyenne <strong>0,40% à 0,65% du capital emprunté par an après 60 ans</strong>, contre 0,15% à 0,30% chez un assureur alternatif à garanties équivalentes.</p>

        <h3>Combien peut-on réellement économiser après 60 ans ?</h3>
        <p>Sur un crédit résiduel de 150 000 € à rembourser sur 12 ans, un emprunteur de 62 ans passe typiquement de <strong>6 200 € à 2 400 € de cotisation annuelle</strong> — soit près de <strong>45 000 € d'économie totale</strong>. Plus vous êtes âgé, plus l'écart bancaire/délégation se creuse. C'est aussi vrai pour les crédits contractés il y a 10 ou 15 ans : la loi Lemoine s'applique <em>rétroactivement</em> à tous les contrats en cours.</p>

        <h3>Faut-il un questionnaire médical après 60 ans ?</h3>
        <p>La loi Lemoine a supprimé le questionnaire de santé <strong>uniquement pour les prêts ≤ 200 000 € par assuré remboursés avant 60 ans</strong>. Après 60 ans, un questionnaire médical est presque toujours demandé. Mais la <strong>convention AERAS</strong> (S'assurer et Emprunter avec un Risque Aggravé de Santé) protège les emprunteurs seniors : un refus d'assurance ne peut pas être opposé sans étude préalable des trois niveaux AERAS, et le droit à l'oubli s'applique 5 ans après la fin d'un protocole thérapeutique pour la plupart des cancers.</p>

        <h3>Équivalence de garanties : le seul motif de refus légal de la banque</h3>
        <p>La banque a <strong>10 jours ouvrés</strong> pour répondre à votre demande de substitution. Elle ne peut refuser que si le nouveau contrat ne présente pas <strong>l'équivalence des garanties minimales</strong> (les 18 critères du CCSF qu'elle a elle-même définis à la signature). Chez Pro-Tection, notre courtier vérifie point par point cette équivalence avant l'envoi du dossier : le taux d'acceptation bancaire est de 100% sur nos délégations 2025.</p>

        <h3>Quotité assurée : le levier oublié pour les couples seniors</h3>
        <p>Pour un couple d'emprunteurs, la quotité peut aller de 50/50 à 100/100. Après 60 ans, ajuster la quotité en fonction des revenus (retraite, pensions de réversion) permet souvent de réduire de 20 à 30% supplémentaires la cotisation totale sans sacrifier la protection réelle. Un point systématiquement analysé lors de l'appel avec votre conseiller.</p>

        <h3>Étapes concrètes pour changer votre assurance emprunteur senior</h3>
        <ol>
          <li>Récupérez votre <strong>tableau d'amortissement</strong> et votre <strong>Fiche Standardisée d'Information (FSI)</strong> — Pro-Tection les demande à votre banque si besoin.</li>
          <li>Recevez vos devis délégation en 48h avec chiffrage précis de l'économie totale.</li>
          <li>Signature électronique du nouveau contrat + envoi automatique du dossier à la banque avec preuve d'équivalence de garanties.</li>
          <li>Résiliation effective sous 10 à 30 jours. Zéro papier à gérer de votre côté.</li>
        </ol>

        <p className="lead font-medium">👉 Vous avez un crédit en cours et plus de 55 ans ? Demandez un chiffrage gratuit : nos clients récupèrent en moyenne <strong>312 € par mois</strong> sur leur mensualité totale.</p>
      </section>

    </>
  );
}
