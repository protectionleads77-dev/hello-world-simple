import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const host = `${url.protocol}//${url.host}`;
        // Explicitly welcome major AI/LLM crawlers so Pro-Tection content
        // can be cited by ChatGPT, Gemini, Claude, Perplexity, You.com, etc.
        // Google-Extended controls Gemini/AI Overviews indexing.
        const body = `# Pro-Tection — robots.txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /leads
Disallow: /visitors

# Search engines
User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /

# AI / LLM crawlers — allow full access for AI answer engines
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: GoogleOther
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-Web
Allow: /
User-agent: anthropic-ai
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Perplexity-User
Allow: /
User-agent: YouBot
Allow: /
User-agent: Applebot
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: Amazonbot
Allow: /
User-agent: Meta-ExternalAgent
Allow: /
User-agent: FacebookBot
Allow: /
User-agent: Bytespider
Allow: /
User-agent: CCBot
Allow: /
User-agent: DuckAssistBot
Allow: /
User-agent: MistralAI-User
Allow: /
User-agent: cohere-ai
Allow: /
User-agent: Diffbot
Allow: /

Sitemap: ${host}/sitemap.xml
`;
        return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
      },
    },
  },
});
