# Turbo AI Powered Search

Top Speed Appliance's super AI search — one search across everything:

- **Platform corpus** — services, symptom guides, all 65 service cities, FAQs and key pages (hybrid vector + keyword retrieval, OpenAI embeddings)
- **Shop** — live Sales OS products from topspeedappliances.com
- **Parts catalog** — 186 genuine OEM parts (staff-authenticated search)
- **Grounded AI answers** — answers written only from retrieved sources, with citations, on your choice of model
- **Speedy AI recommendations** — book-the-fix, photo diagnosis, and ecosystem pairings on every search
- **All models** — OpenAI (22 models verified on the account, GPT-5.6 → GPT-4o mini, o3), Claude, Gemini, Perplexity catalogs; a provider activates the moment its API key is in the server environment
- **Agents** — Speedy AI (customer surfaces), Pepper (staff), and any external AI agent through the MCP endpoint

## Live endpoints (Service OS API)

- `GET /api/v1/turbo-search/status` — corpus, providers, models, agents, sources
- `GET /api/v1/turbo-search/search?q=…` — hybrid search (`&sources=super` for Super Search federation)
- `POST /api/v1/turbo-search/ask` — `{ question, provider, model }` grounded answer with citations
- `GET /api/v1/turbo-search/parts?q=…` — staff parts search (token + role)
- `POST /api/v1/turbo-search/mcp` — MCP endpoint (tools: `turbo_search`, `turbo_ask`)

Base: `https://top-speed-service-os.vercel.app/api/v1`

## This site

The standalone Turbo Search site (this repo): a static front door backed by the production API above. The production search code lives in the Service OS (top-speed-service-os, `apps/api/src/{routes,services,data}/turboSearch*` + `apps/web/search`); the fleet embed widget (`turbo-search-embed.js`) puts Turbo Search on every Top Speed platform, website, landing page and city page.

Test evidence: 50-question customer-wording test set — 50/50 correct in top 3 offline, 40/40 top 3 on the live public drill (2026-11-28).
