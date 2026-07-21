import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Prefetch route chunks + loader data on hover / touchstart / focus.
    // Massively improves perceived nav speed and helps INP by removing the
    // click->fetch->render waterfall on mobile.
    defaultPreload: "intent",
    defaultPreloadDelay: 40,
    defaultPreloadStaleTime: 0,
    defaultPreloadGcTime: 5 * 60 * 1000,
  });

  return router;
};
