import * as React from "react";
import { useRouterState } from "@tanstack/react-router";
import { useQuote } from "@/components/site/QuoteModal";

const KEY = "pt_exit_intent_shown";
const SUPPRESS = ["/devis", "/devis-assurance-gratuit", "/leads", "/visitors", "/contact"];

/**
 * Auto-opens the multi-step QuoteModal to capture leads:
 * - Desktop: on exit-intent (mouse leaves viewport top)
 * - Mobile: after 45s of engaged time or on scroll >70%
 * Shown at most once per session, suppressed on conversion pages.
 */
export function ExitIntentQuote() {
  const { open, isOpen } = useQuote();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (SUPPRESS.some((p) => pathname.startsWith(p))) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {}

    let fired = false;
    const trigger = (source: string) => {
      if (fired || isOpen) return;
      fired = true;
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      open({ trigger: `exit_intent_${source}` } as never);
    };

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) trigger("mouse");
    };
    const onScroll = () => {
      const p = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (p > 0.7) trigger("scroll");
    };
    const timeout = window.setTimeout(() => trigger("idle"), isDesktop ? 60000 : 45000);

    if (isDesktop) document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname, open, isOpen]);

  return null;
}
