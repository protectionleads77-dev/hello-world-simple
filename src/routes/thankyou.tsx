import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/lib/utils";

export const Route = createFileRoute("/thankyou")({
  head: () => ({
    meta: [
      { title: `Merci — ${SITE.name}` },
      { name: "description", content: `Merci — votre demande a bien été reçue par ${SITE.name}.` },
      { property: "og:title", content: `Merci — ${SITE.name}` },
      { property: "og:description", content: `Merci — votre demande a bien été reçue.` },
      { property: "og:url", content: "/thankyou" },
    ],
    links: [{ rel: "canonical", href: "/thankyou" }],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <>
      <PageHero
        eyebrow="Merci"
        title="Merci — Nous avons bien reçu votre demande"
        subtitle="Un conseiller vous contactera bientôt."
        crumbs={[{ label: "Merci" }]}
      />
      <section className="container mx-auto px-4 lg:px-8 max-w-4xl pb-24">
        <div className="rounded-2xl border bg-card p-8 shadow-card text-center">
          <h2 className="text-xl font-semibold mb-2">Merci !</h2>
          <p className="text-foreground/70">Votre demande a bien été envoyée. Nous vous contacterons sous 24h ouvrées.</p>
        </div>
      </section>
    </>
  );
}

export default Route;
