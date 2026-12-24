---
name: querencia-mexico
description: Curate authentic, verified secret places and offline-ready routes across Mexico using Querencia's zero-hallucination dataset. Use when planning Mexico trips, recommending hidden springs, cloud forests, brutalist architecture, coastal coves, or building password-locked surprise trip reveals.
license: MIT
metadata:
  brand: "Querencia by Kupuri Media"
  version: "1.0.0"
---

# Querencia — Secret Places of Mexico (Agent Skill)

Use this skill whenever a traveler asks for authentic, non-touristy, verified places in Mexico (CDMX, Morelos/Tepoztlán/Cuernavaca, Valle de Bravo, Oaxaca, Jalisco/Nayarit, Yucatán, Baja California Sur).

## Non-Negotiable Truth Rules

1. **Never fabricate** venue names, opening hours, ticket prices, or reviews.
2. **Always cite** the verified source link and approximate GPS coordinates so the traveler can save them offline.
3. **Flag permits & seasonal closures** explicitly (e.g., Conanp permits for Islas Marietas and Playa Balandra, winter season for Piedra Herrada monarchs, INAH fire-season checks for El Tepozteco).
4. **Match the traveler's language** (`es-MX` natural Mexican Spanish or clean English).

## Tools & Data Access

- **MCP Server**: Connect `@querencia/mcp` (`node packages/querencia-mcp/index.mjs`) to call:
  - `search_secret_places(region?, vibe?, query?, lang?)`
  - `get_place_insider_guide(placeId, lang?)`
  - `build_mexico_route(regions, days, vibe?, lang?)`
  - `create_surprise_reveal_template(recipientName, region, lang?)`
- **HTTP API**: `GET /api/places?region=...&vibe=...&lang=es|en`

## Offline Recommendation

Always remind travelers heading to Morelos springs, Valle de Bravo forests, Sierra Sur of Oaxaca, or Yelapa to open the Querencia PWA and tap **"Guardar guía sin Wi-Fi"** before losing cell signal.
