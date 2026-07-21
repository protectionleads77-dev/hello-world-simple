import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";

// Routes we want warm in the client cache after the page is idle.
// Chosen for conversion impact (devis, comparateur) and top nav pages.
const IDLE_PREFETCH: string[] = [
  "/devis",
  "/comparateur-mutuelle",
  "/assurance-sante",
  "/contact",
];

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
};

/**
 * Warms route chunks + loader data during browser idle time so the next
 * navigation is instant. Runs once per session, respects Save-Data and
 * slow connections, and skips when the tab is hidden.
 */
export function RoutePrefetcher() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.visibilityState === "hidden") return;

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const conn = nav.connection;
    if (conn?.saveData) return;
    if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return;

    const run = () => {
      for (const to of IDLE_PREFETCH) {
        void router.preloadRoute({ to }).catch(() => {});
      }
    };

    const w = window as IdleWindow;
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(run, { timeout: 3000 })
      : window.setTimeout(run, 1500);

    return () => {
      const cancel = (window as unknown as {
        cancelIdleCallback?: (i: number) => void;
      }).cancelIdleCallback;
      if (w.requestIdleCallback && cancel) {
        cancel(id);
      } else {
        clearTimeout(id);
      }
    };
  }, [router]);

  return null;
}
