import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import imgUrl from "@/assets/hero-family.jpg";
import img from "@/assets/hero-family.jpg?picture";

export const Route = createFileRoute("/mutuelle-famille")({
  head: () => ({
    meta: [
      { title: `Mutuelle Famille — ${SITE.name} | Assurance santé pour toute la famille` },
      { name: "description", content: "Mutuelle famille : couvrez conjoint et enfants avec une seule cotisation avantageuse. Orthodontie enfant, optique, hospitalisation. Gratuité à partir du 3e enfant selon la formule." },
      { name: "keywords", content: "mutuelle famille, mutuelle familiale, assurance santé famille, mutuelle enfants, remboursement orthodontie enfant, mutuelle famille pas chère, complémentaire santé famille, mutuelle couple, mutuelle plusieurs enfants" },
      { property: "og:title", content: `Mutuelle Famille — ${SITE.name}` },
      { property: "og:description", content: "Une seule cotisation pour couvrir conjoint et enfants, avec orthodontie et optique." },
      { property: "og:url", content: "/mutuelle-famille" },
      { property: "og:image", content: imgUrl },
    ],
    links: [{ rel: "canonical", href: "/mutuelle-famille" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Service", serviceType: "Mutuelle famille", name: "Mutuelle Famille", provider: { "@type": "InsuranceAgency", name: SITE.name }, areaServed: { "@type": "Country", name: "France" } },
          { "@type": "FAQPage", mainEntity: [
            { "@type": "Question", name: "Une mutuelle famille est-elle plus avantageuse ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Un contrat famille couvre conjoint et enfants sous une seule cotisation, souvent avec gratuité à partir du 3e enfant, ce qui revient moins cher que des contrats individuels." } },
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
      <PageHero eyebrow="Mutuelle Famille" title="Une mutuelle qui protège toute la famille" subtitle="Conjoint et enfants couverts sous une seule cotisation. Orthodontie, optique et pédiatrie inclus." crumbs={[{ label: "Mutuelle Famille" }]} />
      <ProductLanding
        title="Toute la famille bien couverte, pour moins cher"
        intro="Les besoins de santé d'une famille sont variés : pédiatre, orthodontie des enfants, lunettes, maternité. Notre mutuelle famille regroupe tout le monde sous une cotisation optimisée, avec souvent la gratuité à partir du 3e enfant."
        image={img}
        quoteType="Mutuelle famille"
        benefits={[
          { title: "Une seule cotisation", desc: "Conjoint et enfants couverts sur un même contrat." },
          { title: "Gratuité 3e enfant", desc: "Enfants supplémentaires souvent couverts gratuitement." },
          { title: "Orthodontie enfant", desc: "Prise en charge renforcée de l'appareil dentaire des enfants." },
          { title: "Optique famille", desc: "Renouvellement des lunettes plus fréquent pour les enfants." },
          { title: "Maternité et pédiatrie", desc: "Forfait naissance et suivi des tout-petits." },
          { title: "Téléconsultation 24/7", desc: "Un médecin joignable à toute heure pour vos enfants." },
        ]}
        coverage={[
          "Consultations généraliste, pédiatre et spécialistes",
          "Orthodontie enfant et adulte",
          "Optique : renouvellement adapté aux enfants",
          "Hospitalisation et maternité (forfait naissance)",
          "Vaccins et prévention",
          "Téléconsultation et assistance famille",
        ]}
        whyUs={[
          { title: "Formules évolutives", desc: "Ajoutez un enfant ou un conjoint à tout moment." },
          { title: "Tarif famille négocié", desc: "Des économies d'échelle sur l'ensemble du foyer." },
          { title: "Conseil personnalisé", desc: "Un expert cale les garanties sur l'âge de chaque membre." },
        ]}
        faq={[
          { q: "Une mutuelle famille est-elle plus avantageuse ?", a: "Oui, un contrat unique pour tout le foyer est généralement moins cher que des contrats individuels, avec souvent gratuité dès le 3e enfant." },
          { q: "L'orthodontie des enfants est-elle remboursée ?", a: "La Sécu couvre partiellement l'orthodontie avant 16 ans. Notre mutuelle famille complète fortement ce remboursement." },
          { q: "La maternité est-elle prise en charge ?", a: "Oui, via un forfait naissance et la couverture des frais de maternité et de la chambre particulière." },
          { q: "Peut-on ajouter un enfant en cours d'année ?", a: "Oui, un nouveau-né ou un enfant peut être rattaché au contrat à tout moment." },
        ]}
      />
    </>
  );
}
