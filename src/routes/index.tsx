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
            { "@type": "Question", name: "Quelle est la meilleure mutuelle senior en 2026 ?", acceptedAnswer: { "@type": "Answer", text: "Il n'existe pas de meilleure mutuelle senior unique : le meilleur contrat dépend de votre âge, votre région, vos besoins (dentaire, optique, hospitalisation) et votre budget. Notre comparateur mutuelle senior analyse plus de 25 assureurs pour vous proposer les 3 meilleures offres personnalisées." } },
            { "@type": "Question", name: "Quel est le prix moyen d'une mutuelle senior en 2026 ?", acceptedAnswer: { "@type": "Answer", text: "En 2026, une mutuelle senior coûte en moyenne 19 à 35 €/mois pour une formule économique, 35 à 65 €/mois pour une formule intermédiaire et 70 à 120 €/mois pour une formule premium avec dentaire, optique et audition renforcés. Le prix dépend de l'âge, du régime obligatoire, de la région et du niveau de garanties choisi." } },
            { "@type": "Question", name: "À partir de quel âge parle-t-on de mutuelle senior ?", acceptedAnswer: { "@type": "Answer", text: "La plupart des assureurs considèrent une personne comme senior à partir de 55 ou 60 ans. Les contrats mutuelle senior incluent alors des garanties renforcées sur les postes qui augmentent avec l'âge : hospitalisation, prothèses dentaires, audioprothèses et cures thermales." } },
            { "@type": "Question", name: "Peut-on souscrire une mutuelle senior sans questionnaire médical ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Pro-Tection propose des mutuelles seniors accessibles sans questionnaire médical ni sélection sur les antécédents, quel que soit l'âge (de 55 à 90 ans et plus). Aucune surprime ne peut être appliquée en raison de votre état de santé." } },
            { "@type": "Question", name: "Peut-on changer de mutuelle senior à tout moment ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Depuis la loi de résiliation infra-annuelle de décembre 2020, vous pouvez résilier votre mutuelle à tout moment après un an de contrat, sans frais ni justificatif, avec un préavis d'un mois. Pro-Tection prend en charge l'intégralité des démarches de résiliation auprès de votre ancien assureur." } },
            { "@type": "Question", name: "Combien peut-on économiser en changeant de mutuelle senior ?", acceptedAnswer: { "@type": "Answer", text: "L'économie moyenne constatée sur les dossiers Pro-Tection est de 312 € par an, soit jusqu'à 40 % du montant de la cotisation, à garanties équivalentes. L'écart provient de la mise en concurrence de +25 assureurs partenaires selon votre profil exact." } },
            { "@type": "Question", name: "Qu'est-ce que la loi Lemoine et s'applique-t-elle aux seniors ?", acceptedAnswer: { "@type": "Answer", text: "La loi Lemoine du 28 février 2022 permet à tout emprunteur, sans limite d'âge, de résilier son assurance de prêt immobilier à tout moment et sans frais. Elle supprime aussi le questionnaire médical pour les prêts inférieurs à 200 000 € remboursés avant 60 ans. Les économies peuvent atteindre 5 000 à 20 000 € sur la durée du crédit, en particulier après 60 ans." } },
            { "@type": "Question", name: "Quelle différence entre assurance obsèques et assurance dépendance ?", acceptedAnswer: { "@type": "Answer", text: "L'assurance obsèques verse un capital destiné à financer vos funérailles (5 000 à 10 000 € en moyenne). L'assurance dépendance verse une rente mensuelle si vous perdez votre autonomie (GIR 1 à 4). Les deux contrats sont complémentaires et forment la base d'une prévoyance senior solide." } },
            { "@type": "Question", name: "Quels sont les délais de carence d'une mutuelle senior ?", acceptedAnswer: { "@type": "Answer", text: "Aucun délai de carence sur les soins courants, l'hospitalisation et l'optique. Le dentaire (prothèses, implants) peut être soumis à un délai de 3 mois selon la formule. Aucune surprime liée à l'âge ni à l'état de santé sur les contrats Pro-Tection." } },
            { "@type": "Question", name: "La mutuelle senior couvre-t-elle les médecines douces ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Ostéopathie, chiropraxie, acupuncture, sophrologie, diététique et étiopathie sont couvertes selon la formule choisie, avec un forfait annuel de 150 à 500 €. Ces prestations ne sont pas remboursées par la Sécurité sociale mais peuvent l'être intégralement par une bonne mutuelle senior." } },
            { "@type": "Question", name: "Le devis mutuelle senior Pro-Tection est-il vraiment gratuit ?", acceptedAnswer: { "@type": "Answer", text: "Oui, 100 % gratuit et sans engagement. Vous recevez vos devis en moins de 2 minutes, sans information bancaire. Notre rémunération est prise en charge par l'assureur retenu, jamais par vous." } },
            { "@type": "Question", name: "Pro-Tection est-il un courtier indépendant ?", acceptedAnswer: { "@type": "Answer", text: "Oui. Pro-Tection est un courtier indépendant immatriculé ORIAS n° 14001288, sans lien capitalistique avec un assureur. Cette indépendance garantit l'objectivité des comparaisons et la recommandation du contrat réellement le plus adapté à votre profil." } },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Comment changer de mutuelle senior en 2026",
          description: "Procédure complète pour changer de mutuelle senior grâce à la résiliation infra-annuelle, avec l'accompagnement d'un courtier.",
          totalTime: "PT10M",
          estimatedCost: { "@type": "MonetaryAmount", currency: "EUR", value: "0" },
          step: [
            { "@type": "HowToStep", position: 1, name: "Comparer les offres", text: "Remplir le formulaire de devis Pro-Tection (2 minutes) pour comparer +25 assureurs partenaires selon votre âge, votre région et vos besoins." },
            { "@type": "HowToStep", position: 2, name: "Choisir la meilleure formule", text: "Analyser avec un conseiller expert les 3 devis personnalisés retenus (garanties, tarif, réseau de soins, plafonds)." },
            { "@type": "HowToStep", position: 3, name: "Signer le nouveau contrat", text: "Signer électroniquement en quelques minutes. Aucune avance de frais, aucun questionnaire médical." },
            { "@type": "HowToStep", position: 4, name: "Résiliation prise en charge", text: "Pro-Tection résilie votre ancienne mutuelle (loi de résiliation infra-annuelle) et gère la bascule sans interruption de couverture." },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});
