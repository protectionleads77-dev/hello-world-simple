import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/HomePage";
import { SITE } from "@/lib/utils";
import heroPic from "@/assets/hero-family.jpg?picture";

const SITE_URL = "https://www.pro-tection.fr";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Devis Assurance Gratuit en 2 min — ${SITE.name} | Mutuelle, Emprunteur, Prévoyance` },
      { name: "description", content: "Comparez vos assurances en 2 minutes : mutuelle santé, emprunteur loi Lemoine, prévoyance, dépendance. 25+ assureurs, jusqu'à 40% d'économies. Devis gratuit, sans engagement." },

      { property: "og:title", content: `${SITE.name} — Devis assurance gratuit en 2 minutes` },
      { property: "og:description", content: "Mutuelle, emprunteur, prévoyance, dépendance : comparez 25+ assureurs et économisez jusqu'à 40%." },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preload", as: "image", href: heroPic.img.src, imageSrcset: heroPic.sources.webp, imageSizes: "(max-width: 1024px) 100vw, 50vw", fetchpriority: "high" } as never,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Quelle est la meilleure mutuelle senior en 2025 ?", acceptedAnswer: { "@type": "Answer", text: "Il n'existe pas de meilleure mutuelle senior unique : le meilleur contrat dépend de votre âge, votre région, vos besoins (dentaire, optique, hospitalisation) et votre budget. Notre comparateur mutuelle senior analyse plus de 25 assureurs pour vous proposer les 3 meilleures offres personnalisées." } },
            { "@type": "Question", name: "À partir de quel âge parle-t-on de mutuelle senior ?", acceptedAnswer: { "@type": "Answer", text: "La plupart des assureurs considèrent une personne comme senior à partir de 55 ou 60 ans. Les contrats mutuelle senior incluent alors des garanties renforcées sur les postes qui augmentent avec l'âge : hospitalisation, prothèses dentaires, audioprothèses et cures thermales." } },
            { "@type": "Question", name: "Peut-on changer de mutuelle senior à tout moment ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Depuis la loi de résiliation infra-annuelle de décembre 2020, vous pouvez résilier votre mutuelle à tout moment après un an de contrat, sans frais ni justificatif. Pro-Tection prend en charge l'intégralité des démarches de résiliation." } },
            { "@type": "Question", name: "La loi Lemoine s'applique-t-elle aux seniors ?", acceptedAnswer: { "@type": "Answer", text: "Oui, sans limite d'âge. La loi Lemoine permet à tout emprunteur, senior compris, de changer son assurance de prêt immobilier à tout moment. Les économies peuvent atteindre 20 000 € sur la durée d'un crédit, en particulier après 60 ans où les cotisations bancaires sont élevées." } },
            { "@type": "Question", name: "Quelle différence entre assurance obsèques et assurance dépendance ?", acceptedAnswer: { "@type": "Answer", text: "L'assurance obsèques verse un capital destiné à financer vos funérailles. L'assurance dépendance verse une rente mensuelle si vous perdez votre autonomie (GIR 1 à 4). Les deux contrats sont complémentaires et forment la base d'une prévoyance senior solide." } },
            { "@type": "Question", name: "Le devis mutuelle senior Pro-Tection est-il vraiment gratuit ?", acceptedAnswer: { "@type": "Answer", text: "Oui, 100% gratuit et sans engagement. Vous recevez vos devis en moins de 2 minutes, sans information bancaire. Notre rémunération est prise en charge par l'assureur retenu, jamais par vous." } },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});
