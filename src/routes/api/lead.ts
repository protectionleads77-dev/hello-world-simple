import { createFileRoute } from "@tanstack/react-router";

const PHP_API_BASE = "https://draminesaid.com/directadmin/protectlanding";

function toUrlSearchParams(payload: Record<string, unknown>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, String(item));
    } else {
      params.set(key, String(value));
    }
  }
  return params;
}

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: Record<string, unknown> = {};
        try {
          payload = await request.json();
        } catch {
          payload = {};
        }

        const upstream = await fetch(`${PHP_API_BASE}/submit_form.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const text = await upstream.text();
        let data: { success?: boolean; error?: string; id?: number } = {};
        try {
          data = JSON.parse(text);
        } catch {
          data = {};
        }

        if (!upstream.ok || data.success === false) {
          const formFallback = await fetch(`${PHP_API_BASE}/submit_form.php`, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: toUrlSearchParams(payload).toString(),
          });
          const fallbackText = await formFallback.text();
          let fallbackData: { success?: boolean; error?: string; id?: number } = {};
          try {
            fallbackData = JSON.parse(fallbackText);
          } catch {
            fallbackData = {};
          }
          return Response.json(
            { success: fallbackData.success ?? false, error: fallbackData.error || data.error || "Service temporairement indisponible." },
            { status: formFallback.ok ? 200 : formFallback.status },
          );
        }

        return Response.json({ success: true, id: data.id }, { status: upstream.status });
      },
    },
  },
});
