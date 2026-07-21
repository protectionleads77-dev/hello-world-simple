import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/cat-retraite.jpg";
import img from "@/assets/cat-retraite.jpg?picture";

export const Route = createFileRoute("/mutuelle-pas-chere")({
  head: () => ({
    meta: [
      { title: `Mutuelle Pas Chère 2026 — ${SITE.name} | Dès 9,90€/mois` },
      { name: "description", content: "Mutuelle pas chère dès 9,90€/mois : trouvez la mutuelle la moins chère avec de vraies garanties. Comparez les prix, réduisez votre cotisation face à la hausse des mutuelles 2026." },
      { name: "keywords", content: "mutuelle pas chère, mutuelle la moins chère, prix mutuelle santé, tarif mutuelle, hausse mutuelle 2026, mutuelle économique, mutuelle petit budget, complémentaire santé pas chère, mutuelle first prix, devis mutuelle pas chère" },
      { property: "og:title", content: `Mutuelle Pas Chère 2026 — ${SITE.name}` },
      { property: "og:description", content: "Trouvez la mutuelle la moins chère avec de vraies garanties, dès 9,90€/mois." },
      { property: "og:url", content: "/mutuelle-pas-chere" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-pas-chere" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle santé pas chère", name: "Mutuelle Pas Chère", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "Combien coûte une mutuelle santé pas chère ?", acceptedAnswer: { "@type": "Answer", text: "Les formules d'entrée de gamme démarrent autour de 9,90€/mois pour une personne seule. Le prix dépend de l'âge, du lieu de résidence et du niveau de garanties." } },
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
      <PageHero eyebrow="Mutuelle Pas Chère" title="La mutuelle la moins chère, sans sacrifier vos garanties" subtitle="Face à la hausse des mutuelles 2026, comparez et réduisez votre cotisation dès 9,90€/mois." crumbs={[{ label: "Mutuelle Pas Chère" }]} />
      <ProductLanding
        title="Payez moins cher pour une couverture qui vous protège vraiment"
        intro="Les cotisations augmentent en 2026, mais une mutuelle pas chère ne veut pas dire mal remboursée. Nous comparons les offres les plus compétitives du marché pour vous garantir le meilleur rapport garanties/prix, sans frais cachés."
        image={img}
        quoteType="Mutuelle pas chère"
        benefits={[
          { title: "Dès 9,90€/mois", desc: "Des formules essentielles accessibles à tous les budgets." },
          { title: "Sans frais de dossier", desc: "Aucun frais caché ni surprise sur votre première cotisation." },
          { title: "Formule sur-mesure", desc: "Payez uniquement pour les garanties dont vous avez besoin." },
          { title: "Résiliable à tout moment", desc: "Après 1 an, changez sans frais grâce à la résiliation infra-annuelle." },
          { title: "Face à la hausse 2026", desc: "Nous renégocions pour amortir l'augmentation des tarifs." },
          { title: "Sans questionnaire médical", desc: "Sur de nombreuses formules d'entrée de gamme." },
        ]}
        coverage={[
          "Consultations généraliste et spécialiste",
          "Pharmacie et analyses médicales",
          "Hospitalisation : forfait journalier pris en charge",
          "Optique : forfait lunettes et 100% Santé",
          "Dentaire : soins et prothèses 100% Santé",
          "Téléconsultation incluse",
        ]}
        whyUs={[
          { title: "Prix imbattables", desc: "Nous négocions des tarifs de groupe auprès de +25 assureurs." },
          { title: "Transparence totale", desc: "Le prix affiché est le prix payé, garanti sans hausse cachée." },
          { title: "Économies moyennes", desc: "312€/an économisés par nos utilisateurs." },
        ]}
        faq={[
          { q: "Combien coûte une mutuelle santé ?", a: "Une mutuelle pas chère démarre autour de 9,90€/mois pour une personne seule. Le tarif varie selon l'âge, la région et le niveau de garanties." },
          { q: "Une mutuelle pas chère rembourse-t-elle bien ?", a: "Oui, si elle est bien choisie. Nous sélectionnons des formules économiques qui couvrent l'essentiel et le 100% Santé (optique, dentaire, audio)." },
          { q: "Comment réduire le prix de ma mutuelle ?", a: "En adaptant les garanties à vos besoins réels et en comparant régulièrement. Nos conseillers renégocient votre contrat chaque année." },
          { q: "Pourquoi les mutuelles augmentent en 2026 ?", a: "Hausse des dépenses de santé et des transferts de charges de la Sécurité sociale. Comparer reste le meilleur moyen de limiter l'impact." },
        ]}
      />
    </>
  );
}
