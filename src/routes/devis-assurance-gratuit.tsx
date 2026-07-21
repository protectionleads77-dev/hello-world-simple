import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Clock, Users } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/components/site/QuoteModal";
import { SITE } from "@/lib/utils";

export const Route = createFileRoute("/devis-assurance-gratuit")({
  head: () => ({
    meta: [
      { title: `Devis Assurance Gratuit en 2 min — ${SITE.name} | Comparateur en ligne` },
      { name: "description", content: "Devis assurance gratuit et sans engagement en 2 minutes : mutuelle santé, assurance emprunteur, prévoyance, dépendance. Comparez 25+ assureurs et économisez jusqu'à 40%." },
      { property: "og:title", content: "Devis Assurance Gratuit en 2 min — Comparateur en ligne" },
      { property: "og:description", content: "Comparez 25+ assureurs en 2 minutes. Devis 100% gratuit, sans engagement, conseiller humain." },
      { property: "og:url", content: "/devis-assurance-gratuit" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/devis-assurance-gratuit" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name: "Devis assurance gratuit en ligne",
            serviceType: "Comparateur d'assurance",
            description: "Devis gratuit en 2 minutes pour mutuelle santé, assurance emprunteur, prévoyance et dépendance. Comparaison de 25+ assureurs, sans engagement.",
            provider: { "@type": "InsuranceAgency", name: SITE.name, telephone: SITE.phone, url: "/" },
            areaServed: { "@type": "Country", name: "France" },
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock", description: "Devis 100% gratuit et sans engagement" },
          },
          {
            "@type": "FAQPage",
            mainEntity: [
              { "@type": "Question", name: "Le devis d'assurance est-il vraiment gratuit ?", acceptedAnswer: { "@type": "Answer", text: "Oui, 100% gratuit et sans engagement. Notre rémunération est prise en charge par l'assureur retenu si vous souscrivez, jamais par vous. Vous n'avez aucune information bancaire à fournir pour recevoir vos devis." } },
              { "@type": "Question", name: "Combien de temps pour obtenir un devis assurance en ligne ?", acceptedAnswer: { "@type": "Answer", text: "Vos devis personnalisés arrivent en moins de 2 minutes après votre demande. Un conseiller expert vous rappelle sous 24h pour affiner votre choix si besoin." } },
              { "@type": "Question", name: "Quelles assurances peut-on comparer ?", acceptedAnswer: { "@type": "Answer", text: "Mutuelle santé (particulier, famille, TNS, senior), assurance emprunteur (loi Lemoine), prévoyance (décès, invalidité, obsèques) et assurance dépendance. Nos conseillers vous orientent vers la couverture adaptée à votre situation." } },
              { "@type": "Question", name: "Puis-je changer d'assurance à tout moment ?", acceptedAnswer: { "@type": "Answer", text: "Oui pour la mutuelle santé après 1 an (loi de résiliation infra-annuelle 2020) et à tout moment pour l'assurance emprunteur (loi Lemoine 2022). Nous prenons en charge toutes les démarches de résiliation." } },
            ],
          },
        ],
      }),
    }],
  }),
  component: Page,
});

function Page() {
  const { open } = useQuote();
  const products = [
    { title: "Mutuelle santé", desc: "Particulier, famille, TNS ou senior : complémentaire adaptée à votre âge et vos besoins.", cta: "Devis mutuelle" },
    { title: "Assurance emprunteur", desc: "Loi Lemoine : changez à tout moment et économisez jusqu'à 15 000 € sur votre crédit.", cta: "Devis emprunteur" },
    { title: "Prévoyance", desc: "Protégez vos proches : décès, invalidité, obsèques. Rentes et capitaux garantis.", cta: "Devis prévoyance" },
    { title: "Assurance dépendance", desc: "Rente à vie en cas de perte d'autonomie. Capital équipement et assistance aidants inclus.", cta: "Devis dépendance" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Devis en ligne"
        title="Votre devis d'assurance gratuit en 2 minutes"
        subtitle="Un seul formulaire, 25+ assureurs comparés, jusqu'à 40% d'économies. Sans engagement, sans information bancaire."
        crumbs={[{ label: "Devis assurance gratuit" }]}
      />

      <section className="container mx-auto px-4 lg:px-8 max-w-6xl pb-16">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Clock, title: "2 minutes chrono", desc: "Formulaire simple, réponse immédiate par email." },
            { icon: ShieldCheck, title: "100% gratuit", desc: "Sans engagement, sans info bancaire, sans spam." },
            { icon: Users, title: "Conseiller humain", desc: "Un expert dédié vous rappelle sous 24h pour affiner." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border bg-card p-6 shadow-card">
              <f.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold text-lg mb-1">{f.title}</h3>
              <p className="text-sm text-foreground/70">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-gradient-primary p-8 md:p-12 text-primary-foreground shadow-elegant text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Recevez vos devis maintenant</h2>
          <p className="text-white/85 mb-6 max-w-2xl mx-auto">Mutuelle, emprunteur, prévoyance ou dépendance : dites-nous ce que vous cherchez, on s'occupe du reste.</p>
          <Button variant="secondary" size="lg" onClick={() => open()}>Obtenir mon devis gratuit</Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {products.map((p) => (
            <div key={p.title} className="rounded-2xl border bg-card p-6 shadow-card hover:shadow-elegant transition">
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-foreground/70 mb-4">{p.desc}</p>
              <Button variant="outline" onClick={() => open()}>{p.cta} →</Button>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 lg:px-8 max-w-4xl py-16 prose prose-lg dark:prose-invert">
        <h2>Pourquoi passer par un comparateur d'assurance en ligne ?</h2>
        <p>Comparer les assurances soi-même prend en moyenne <strong>4 à 6 heures</strong> pour un résultat souvent partiel : la plupart des internautes ne consultent que 2 à 3 assureurs, laissant sur la table entre <strong>300 € et 900 € d'économies par an</strong>. Un comparateur d'assurance en ligne interroge simultanément 25+ compagnies partenaires sur votre profil réel — âge, situation, besoins, budget — et vous présente les meilleures offres en quelques minutes.</p>

        <h3>Comment fonctionne un devis d'assurance gratuit ?</h3>
        <p>Vous remplissez un formulaire court (moins de 2 minutes), sans information bancaire ni copie de pièce d'identité à ce stade. Nos algorithmes croisent vos réponses avec les grilles tarifaires de nos assureurs partenaires. Vous recevez un email avec 3 offres personnalisées, classées par rapport qualité/prix. Un conseiller Pro-Tection vous rappelle sous 24 h — ou jamais si vous préférez décider seul.</p>

        <h3>Toutes les assurances que nous comparons</h3>
        <ul>
          <li><strong>Mutuelle santé</strong> — particulier, famille, indépendant / TNS avec loi Madelin, senior après 60 ans.</li>
          <li><strong>Assurance emprunteur</strong> — délégation loi Lemoine à tout âge, y compris crédits en cours depuis plus de 10 ans.</li>
          <li><strong>Prévoyance</strong> — décès, invalidité, incapacité de travail, obsèques, garantie accident de la vie.</li>
          <li><strong>Assurance dépendance</strong> — rente à vie en cas de perte d'autonomie (GIR 1-4), capital équipement, assistance aidants.</li>
        </ul>

        <h3>Combien peut-on économiser en changeant d'assurance ?</h3>
        <p>Sur une <strong>mutuelle santé senior</strong>, l'économie moyenne constatée chez nos clients est de <strong>312 €/an</strong> (jusqu'à 40 % de la cotisation). Sur une <strong>assurance emprunteur</strong> après 55 ans, la délégation loi Lemoine fait économiser en moyenne <strong>7 000 à 15 000 €</strong> sur la durée résiduelle du crédit. Sur une <strong>prévoyance TNS</strong>, l'optimisation loi Madelin permet 20 à 35 % de déduction fiscale supplémentaire à couverture égale.</p>

        <h3>Est-ce vraiment sans engagement ?</h3>
        <p>Oui. Recevoir un devis ne vous engage à rien. Vous n'êtes contacté que si vous acceptez explicitement d'être rappelé. Aucune donnée n'est revendue à des tiers — nous sommes courtier immatriculé <strong>ORIAS</strong> et RGPD-compliant, données hébergées en France.</p>

        <div className="not-prose mt-8 rounded-3xl bg-accent p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-lg">Prêt à comparer ?</div>
            <div className="text-sm text-foreground/70">Vos devis personnalisés arrivent en moins de 2 minutes.</div>
          </div>
          <Button size="lg" onClick={() => open()}><Check className="mr-2 h-4 w-4" /> Devis gratuit maintenant</Button>
        </div>
      </section>
    </>
  );
}
