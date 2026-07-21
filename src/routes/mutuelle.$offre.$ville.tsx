import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProductLanding } from "@/components/site/ProductLanding";
import { SITE } from "@/lib/utils";
import { CITIES, OFFRES } from "@/lib/localSeo";
import imgUrl from "@/assets/hero-family.jpg";
import img from "@/assets/hero-family.jpg?picture";

export const Route = createFileRoute("/mutuelle/$offre/$ville")({
  loader: ({ params }) => {
    const offre = OFFRES[params.offre];
    const city = CITIES[params.ville];
    if (!offre || !city) throw notFound();
    return { offre, city, offreSlug: params.offre, villeSlug: params.ville };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Page introuvable" }, { name: "robots", content: "noindex" }] };
    }
    const { offre, city } = loaderData;
    const path = `/mutuelle/${params.offre}/${params.ville}`;
    const title = `${offre.titlePrefix} à ${city.name} 2026 — Comparez et économisez | ${SITE.name}`;
    const description = `${offre.label} à ${city.name} (${city.postal}) : comparez les meilleures offres 2026, économisez jusqu'à 40%. Devis gratuit en 2 minutes, sans engagement.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: offre.keywords(city.name) },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: path },
        { property: "og:image", content: imgUrl },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: path }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              serviceType: offre.label,
              name: `${offre.label} à ${city.name}`,
              description,
              areaServed: { "@type": "City", name: city.name, address: { "@type": "PostalAddress", postalCode: city.postal, addressRegion: city.region, addressCountry: "FR" } },
              provider: { "@type": "InsuranceAgency", name: SITE.name, areaServed: city.name },
              offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: "Devis gratuit et sans engagement" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Accueil", item: "/" },
                { "@type": "ListItem", position: 2, name: offre.label, item: `/mutuelle/${params.offre}/${params.ville}` },
                { "@type": "ListItem", position: 3, name: city.name },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                { "@type": "Question", name: `Quelle est la meilleure ${offre.label.toLowerCase()} à ${city.name} ?`, acceptedAnswer: { "@type": "Answer", text: `La meilleure ${offre.label.toLowerCase()} à ${city.name} dépend de votre profil et de vos besoins. Notre comparateur analyse en temps réel les offres de +25 assureurs disponibles à ${city.name} (${city.postal}) pour vous proposer les formules les plus adaptées.` } },
                { "@type": "Question", name: `Combien coûte une ${offre.label.toLowerCase()} à ${city.name} ?`, acceptedAnswer: { "@type": "Answer", text: `Le prix d'une ${offre.label.toLowerCase()} à ${city.name} varie selon l'âge, la composition du foyer et le niveau de garanties. Comptez en moyenne entre 25€ et 90€/mois. Obtenez un tarif personnalisé en 2 minutes.` } },
                { "@type": "Question", name: `Le devis est-il gratuit à ${city.name} ?`, acceptedAnswer: { "@type": "Answer", text: `Oui, notre comparateur et les devis sont 100% gratuits et sans engagement, partout à ${city.name} et en ${city.region}.` } },
              ],
            },
          ],
        }),
      }],
    };
  },
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-32 text-center">
      <h1 className="text-3xl font-bold mb-4">Ville ou offre introuvable</h1>
      <p><Link to="/" className="underline">Retour à l'accueil</Link></p>
    </div>
  ),
  errorComponent: () => <div className="container mx-auto px-4 py-32">Erreur de chargement.</div>,
  component: LocalPage,
});

function LocalPage() {
  const { offre, city, offreSlug } = Route.useLoaderData();
  const h1 = `${offre.h1Prefix} à ${city.name} — Comparateur 2026`;
  const subtitle = `Comparez les meilleures offres ${offre.label.toLowerCase()} à ${city.name} (${city.postal}). Devis gratuit, économies jusqu'à 40%.`;

  const otherCities = Object.entries(CITIES).filter(([slug]) => slug !== Route.useParams().ville).slice(0, 8);

  return (
    <>
      <PageHero
        eyebrow={`${offre.label} — ${city.name}`}
        title={h1}
        subtitle={subtitle}
        crumbs={[{ label: offre.label, to: `/mutuelle/${offreSlug}/${Route.useParams().ville}` }, { label: city.name }]}
      />
      <ProductLanding
        title={`${offre.label} à ${city.name} : trouvez la formule idéale`}
        intro={offre.intro(city.name)}
        image={img}
        quoteType={`${offre.quoteType} - ${city.name}`}
        benefits={[
          { title: `Offres locales ${city.name}`, desc: `Assureurs présents à ${city.name} et dans toute la région ${city.region}.` },
          { title: "Économies jusqu'à 40%", desc: `Nos utilisateurs à ${city.name} économisent en moyenne 312€/an.` },
          { title: "Devis en 2 minutes", desc: "Un questionnaire simple, un classement instantané." },
          { title: "100% gratuit", desc: "Aucun frais, aucun engagement." },
          { title: "Conseiller local", desc: `Un expert connaît le tissu médical de ${city.name} et vous oriente.` },
          { title: "Résiliation gérée", desc: "Nous nous occupons de résilier votre ancienne mutuelle." },
        ]}
        coverage={[
          `Réseau de soins partenaires disponibles à ${city.name}`,
          "Remboursements optique, dentaire, hospitalisation renforcés",
          "Tiers payant chez la plupart des professionnels de santé",
          "Téléconsultation 24/7 incluse dans la majorité des formules",
          "Médecines douces (ostéopathie, acupuncture) prises en charge",
          `Prise en charge en clinique privée à ${city.name} et alentours`,
        ]}
        whyUs={[
          { title: `Expertise ${city.region}`, desc: `Nous connaissons les habitudes de soins et cliniques de ${city.name}.` },
          { title: "Comparaison neutre", desc: "Nous ne favorisons aucun assureur : seul votre intérêt compte." },
          { title: "Accompagnement humain", desc: "Un conseiller dédié pour finaliser votre choix." },
        ]}
        faq={[
          { q: `Quelle est la meilleure ${offre.label.toLowerCase()} à ${city.name} ?`, a: `Cela dépend de votre profil. Notre comparateur identifie en 2 minutes la formule la plus adaptée aux habitants de ${city.name} (${city.postal}).` },
          { q: `Combien coûte une ${offre.label.toLowerCase()} à ${city.name} ?`, a: `Comptez entre 25€ et 90€/mois selon l'âge et les garanties. Obtenez un tarif personnalisé pour votre code postal ${city.postal}.` },
          { q: `Puis-je souscrire en ligne depuis ${city.name} ?`, a: `Oui, la souscription est 100% en ligne. Vous pouvez aussi échanger avec un conseiller par téléphone.` },
          { q: `Comment changer de mutuelle à ${city.name} ?`, a: `Depuis la résiliation infra-annuelle, vous pouvez changer après 1 an à tout moment. Nous gérons toutes les démarches pour vous.` },
        ]}
      />

      <section className="container mx-auto px-4 lg:px-8 max-w-4xl py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Contexte santé à {city.name}</h2>
        <p className="text-foreground/80 leading-relaxed mb-4">{city.cityContext}</p>
        <h3 className="text-xl font-semibold mt-6 mb-2">Principaux établissements de santé à {city.name}</h3>
        <p className="text-foreground/80 leading-relaxed mb-4">{city.clinics}. Une bonne {offre.label.toLowerCase()} à {city.name} doit garantir un accès facile à ces établissements, en secteur 1 comme en secteur 2.</p>
        <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">
          <div className="text-sm font-semibold text-primary mb-1">💡 Conseil local Pro-Tection</div>
          <p className="text-foreground/85">{city.localTip}</p>
        </div>
      </section>

      <section className="container mx-auto px-4 lg:px-8 max-w-6xl pb-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{offre.label} dans d'autres villes</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {otherCities.map(([slug, c]) => (
            <Link
              key={slug}
              to="/mutuelle/$offre/$ville"
              params={{ offre: offreSlug, ville: slug }}
              className="rounded-lg border border-border p-4 hover:bg-muted/40 transition-colors"
            >
              <div className="font-semibold">{offre.label} {c.name}</div>
              <div className="text-sm text-foreground/60">{c.region}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
