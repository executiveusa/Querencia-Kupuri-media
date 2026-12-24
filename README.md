# Querencia — Kupuri Media

*El lugar donde más te sientes tú mismo. · The place where you feel most yourself.*

Querencia is a **bilingual (`es-MX` / `en`) offline-first Mexico Secret Places PWA**, layered editorial scroll-world, creative-track portfolio case study, and portable **AI Agent Plugin suite** (`@querencia/mcp` + `skills/querencia-mexico/SKILL.md`), governed by [Vibe Engineering](https://github.com/executiveusa/vibe-engineering).

## What's Inside

- **`web/`** — Next.js 15 App Router PWA:
  - Animated **QUERENCIA** kinetic entrance & layered native-scroll editorial scenes (zero scroll-jacking, zero black dead zones).
  - **Secret Mexico Atlas**: 22 verified real places across 6 regions (CDMX, Morelos, Valle de Bravo, Oaxaca, Jalisco/Nayarit, Yucatán & Baja) with offline SVG Mexico map, mood filters, GPS coordinates, and verified source links.
  - **Mi Querencia Passport**: IndexedDB offline persistence + 1-tap **9:16 Story Card PNG export** for Instagram/TikTok.
  - **Offline-First Mobile PWA**: Service Worker (`public/sw.js`) + `manifest.webmanifest` + 1-tap *"Guardar guía sin Wi-Fi"*.
  - **Monetization**: Env-configured Stripe/Lemon Squeezy checkout links for **Querencia Offline Pass** and **Regala una Querencia**, plus guarded WhatsApp/email handoff.
  - **Portfolio Case Study**: `/[lang]/caso` and embeddable `/[lang]/caso?embed=1`.
- **`packages/querencia-mcp/`** — Zero-dependency MCP stdio server (`search_secret_places`, `get_place_insider_guide`, `build_mexico_route`, `create_surprise_reveal_template`).
- **`skills/querencia-mexico/SKILL.md`** — Portable Agent Skill for Claude Code, Antigravity, Cursor, and Codex.

## Quick Start

```bash
# Web App (Offline PWA)
cd web
pnpm install
pnpm dev

# MCP Server & Tests
cd packages/querencia-mcp
npm test
node index.mjs
```

## Environment Variables (`web/.env.local`)

- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Real WhatsApp number (guarded until set)
- `NEXT_PUBLIC_CONTACT_EMAIL` — Contact email (default: `hola@kupurimedia.com`)
- `NEXT_PUBLIC_CREDIT_NAME`, `NEXT_PUBLIC_CREDIT_ROLE`, `NEXT_PUBLIC_CREDIT_URL` — Creative Strategist portfolio attribution
- `NEXT_PUBLIC_PASS_CHECKOUT_URL`, `NEXT_PUBLIC_GIFT_CHECKOUT_URL` — Stripe Payment Links / Lemon Squeezy URLs
- `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` — Optional server-side lead webhook