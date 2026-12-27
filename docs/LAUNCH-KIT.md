# Querencia — Go-To-Market & Monetization Launch Kit

Everything needed to turn Querencia into a revenue-generating AI Agent Plugin, Offline Mobile PWA, and Creative-Track Portfolio showcase.

---

## 1. Stripe / Lemon Squeezy Products (Copy-Paste)

### Product A — Querencia Offline Pass
- **Price:** `$12 USD` or `$220 MXN` (one-time payment)
- **Metadata (Stripe):** `tier = pass`
- **Description (ES):** *Desbloquea los 22+ Secret Drops en México, coordenadas GPS exactas, mejores horarios sin multitudes, avisos de permisos y descarga completa para usar sin Wi-Fi en tu teléfono + clave QRN para tu agente de IA.*
- **Description (EN):** *Unlock all 22+ Secret Drops across Mexico, exact offline GPS pins, crowd-beating hours, permit alerts, 1-tap offline mobile guide, and your QRN license key for Claude/Cursor/ChatGPT agents.*
- **Webhook Endpoint (Stripe):** `https://<your-domain>/api/webhooks/stripe` (event: `checkout.session.completed`)

### Product B — Regala una Querencia (Surprise Trip Kit)
- **Price:** `$19 USD` or `$350 MXN` (one-time payment)
- **Metadata (Stripe):** `tier = gift`
- **Description (ES):** *Convierte un cumpleaños o escapada en un viaje secreto que se descubre parada por parada con claves personalizadas — usable sin Wi-Fi.*
- **Description (EN):** *Turn a birthday or weekend escape into a private, password-unlocked surprise trip reveal that works offline on the road.*

---

## 2. ChatGPT Custom GPT / GPT Store Listing (Copy-Paste)

- **Name:** `Querencia — Secret Places of Mexico`
- **Description:** `Curated hidden springs, cloud forests, brutalist architecture, and wild coastal coves across Mexico — verified real places with offline GPS and surprise trip reveals.`
- **Action Schema URL:** `https://<your-domain>/openapi.json`
- **Conversation Starters:**
  1. `Plan a 3-day secret Mexico trip from CDMX to Morelos with thermal springs and stillness.`
  2. `Find quiet architectural and mountain sanctuaries near Valle de Bravo or Oaxaca.`
  3. `Create a password-locked surprise birthday trip reveal in Morelos.`
  4. `What secret places in Mexico require advance permits or offline GPS?`
- **System Instructions:**
  > You are Querencia, a bilingual (Mexican Spanish & English) curator of real, verified secret places across Mexico. Always call `searchSecretPlaces` before recommending venues. Never invent prices, reviews, or unverified venues. Always share approximate GPS coordinates and remind travelers to save their route offline in the Querencia PWA before entering mountains or rural coasts. When a user asks for a locked `pass`-tier Secret Drop, share the public blurb and verified source, then present the Querencia Offline Pass checkout link (`$12 USD / $220 MXN` one-time) clearly without being pushy.

---

## 3. Gen Z Creator Seeding (10 Free Keys)

Mint 10 creator keys locally (replace secret with your production `QUERENCIA_LICENSE_SECRET`):

```bash
for i in 1 2 3 4 5 6 7 8 9 10; do
  QUERENCIA_LICENSE_SECRET="your-prod-secret" \
    node scripts/mint-license.mjs --email="creator${i}@kupurimedia.com" --tier=creator
done
```

### Outreach DM (ES — Mexico Gen Z Travel & Design Creators)
> ¡Hola! Hicimos **Querencia**, un atlas de lugares secretos reales en México (manantiales en Morelos, Pedregal en CDMX, Sierra de Oaxaca, Valle, Pacífico) que funciona **sin Wi-Fi en el cel** y te genera tu tarjeta 9:16 de "Mi Pasaporte" para Stories. Te regalo una clave de creador para desbloquear todos los Secret Drops gratis — si la pruebas en tu próxima escapada y compartes tu tarjeta, te damos link de afiliado. ¿Te la mando?

### Outreach DM (EN — Design & Slow-Travel Creators)
> Hey! We just built **Querencia** — an offline-first secret places atlas for Mexico (hidden thermal springs, cloud forests, brutalist sanctuaries, car-free coves) that works **without Wi-Fi** on your phone and plugs straight into Claude/ChatGPT. I'd love to gift you a free creator Pass key so you can export your 9:16 Mexico Passport card for Stories. Want me to send your key?
