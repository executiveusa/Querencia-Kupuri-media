#!/usr/bin/env node
// @querencia/mcp — Monetization-ready Model Context Protocol (MCP) stdio server (zero deps).
// Free tier: full access to 12 curated Mexico places + search across all 22 places.
// Querencia Pass (QUERENCIA_LICENSE_KEY): unlocks all Secret Drop GPS pins, insider notes,
// full multi-day secret routes, and custom password-locked Surprise Reveal templates.

import { createHmac, timingSafeEqual } from "node:crypto"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { createInterface } from "node:readline"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_PATH = join(__dirname, "places.json")

const DEFAULT_CHECKOUT_URL =
  process.env.QUERENCIA_PASS_CHECKOUT_URL || "https://querencia.kupurimedia.com/es#pass"
const LICENSE_SECRET = process.env.QUERENCIA_LICENSE_SECRET || "querencia-dev-secret-change-in-prod"

export function loadPlaces() {
  return JSON.parse(readFileSync(DATA_PATH, "utf8"))
}

export function verifyPassKey(rawKey = process.env.QUERENCIA_LICENSE_KEY || "") {
  const key = String(rawKey || "").trim()
  if (!key) return { unlocked: false, reason: "no_key" }
  const dot = key.lastIndexOf(".")
  if (!key.startsWith("QRN-") || dot === -1) return { unlocked: false, reason: "invalid_format" }
  const body = key.slice(0, dot)
  const provided = key.slice(dot + 1).toUpperCase()
  const expected = createHmac("sha256", LICENSE_SECRET).update(body).digest("hex").slice(0, 16).toUpperCase()
  const a = Buffer.from(provided, "utf8")
  const b = Buffer.from(expected, "utf8")
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { unlocked: false, reason: "invalid_signature" }
  }
  const encoded = body.split("-").slice(2).join("-")
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"))
    return { unlocked: true, tier: parsed.tier || "pass", email: parsed.email || "" }
  } catch {
    return { unlocked: false, reason: "corrupt_payload" }
  }
}

function buildUpgradePrompt(lang = "es") {
  return {
    locked: true,
    product: "Querencia Offline Pass",
    price: lang === "es" ? "$220 MXN (o $12 USD) pago único" : "$12 USD (or $220 MXN) one-time",
    checkoutUrl: DEFAULT_CHECKOUT_URL,
    howToUnlock:
      lang === "es"
        ? "Consigue tu clave QRN en el enlace y configúrala en QUERENCIA_LICENSE_KEY o en el Atlas PWA sin Wi-Fi."
        : "Get your QRN key at the checkout link and set QUERENCIA_LICENSE_KEY (or paste it in the offline PWA).",
  }
}

export function checkPassStatus({ licenseKey, lang = "es" } = {}) {
  const status = verifyPassKey(licenseKey || process.env.QUERENCIA_LICENSE_KEY)
  if (status.unlocked) {
    return {
      unlocked: true,
      tier: status.tier,
      message:
        lang === "es"
          ? "Querencia Pass activo: todos los Secret Drops, GPS y rutas offline están desbloqueados."
          : "Querencia Pass active: all Secret Drops, GPS pins, and offline routes are unlocked.",
    }
  }
  return {
    unlocked: false,
    tier: "free",
    upgrade: buildUpgradePrompt(lang),
  }
}

export function searchSecretPlaces({ region, vibe, query, lang = "es", licenseKey } = {}) {
  const { unlocked } = verifyPassKey(licenseKey || process.env.QUERENCIA_LICENSE_KEY)
  const places = loadPlaces()
  const q = (query || "").trim().toLowerCase()
  return places
    .filter((p) => {
      if (region && p.region !== region) return false
      if (vibe && !p.vibes.includes(vibe)) return false
      if (q) {
        const hay = `${p.name} ${p.town} ${p.blurb.es} ${p.blurb.en}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
    .map((p) => {
      const isLocked = p.tier === "pass" && !unlocked
      return {
        id: p.id,
        name: p.name,
        region: p.region,
        town: p.town,
        vibes: p.vibes,
        tier: p.tier,
        locked: isLocked,
        coords: isLocked ? null : p.coords,
        bestTime: p.bestTime[lang] || p.bestTime.es,
        blurb: p.blurb[lang] || p.blurb.es,
        source: p.link,
        retrievedAt: p.retrievedAt,
        ...(isLocked ? { upgrade: buildUpgradePrompt(lang) } : {}),
      }
    })
}

export function getPlaceInsiderGuide({ placeId, lang = "es", licenseKey } = {}) {
  const { unlocked } = verifyPassKey(licenseKey || process.env.QUERENCIA_LICENSE_KEY)
  const place = loadPlaces().find((p) => p.id === placeId)
  if (!place) return { error: `Place not found: ${placeId}` }
  const isLocked = place.tier === "pass" && !unlocked
  if (isLocked) {
    return {
      id: place.id,
      name: place.name,
      town: place.town,
      region: place.region,
      tier: "pass",
      blurb: place.blurb[lang] || place.blurb.es,
      source: place.link,
      upgrade: buildUpgradePrompt(lang),
    }
  }
  return {
    id: place.id,
    name: place.name,
    town: place.town,
    region: place.region,
    tier: place.tier,
    coords: place.coords,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${place.coords.lat},${place.coords.lng}`,
    bestTime: place.bestTime[lang] || place.bestTime.es,
    blurb: place.blurb[lang] || place.blurb.es,
    insiderTip: place.insiderTip[lang] || place.insiderTip.es,
    permitNote: place.permitNote?.[lang] || null,
    source: place.link,
    retrievedAt: place.retrievedAt,
  }
}

export function buildMexicoRoute({ regions = ["cdmx", "morelos"], days = 3, vibe, lang = "es", licenseKey } = {}) {
  const { unlocked } = verifyPassKey(licenseKey || process.env.QUERENCIA_LICENSE_KEY)
  const places = loadPlaces().filter((p) => {
    if (regions.length > 0 && !regions.includes(p.region)) return false
    if (vibe && !p.vibes.includes(vibe)) return false
    if (!unlocked && p.tier === "pass") return false
    return true
  })
  const clampedDays = Math.max(1, Math.min(7, Number(days) || 3))
  const perDay = Math.max(1, Math.ceil(Math.min(places.length, clampedDays * 2) / clampedDays))
  const itinerary = []
  for (let d = 0; d < clampedDays; d++) {
    const stops = places.slice(d * perDay, (d + 1) * perDay)
    if (stops.length === 0) break
    itinerary.push({
      day: d + 1,
      stops: stops.map((s) => ({
        id: s.id,
        name: s.name,
        town: s.town,
        coords: s.coords,
        bestTime: s.bestTime[lang] || s.bestTime.es,
        insiderTip: s.insiderTip[lang] || s.insiderTip.es,
        source: s.link.href,
      })),
    })
  }
  return {
    brand: "Querencia",
    tier: unlocked ? "pass" : "free",
    offlineTip:
      lang === "es"
        ? "Guarda estas coordenadas en Querencia PWA antes de salir a carretera o sierra."
        : "Save these coordinates in the Querencia PWA before heading into the sierra or coast.",
    days: itinerary.length,
    itinerary,
    ...(!unlocked ? { upgrade: buildUpgradePrompt(lang) } : {}),
  }
}

export function createSurpriseRevealTemplate({ recipientName = "Invitado", region = "morelos", lang = "es", licenseKey } = {}) {
  const { unlocked } = verifyPassKey(licenseKey || process.env.QUERENCIA_LICENSE_KEY)
  const allStops = loadPlaces().filter((p) => p.region === region)
  const stops = (unlocked ? allStops : allStops.filter((p) => p.tier === "free")).slice(0, unlocked ? 5 : 3)
  const keywords = ["AGUA", "NIEBLA", "SOL", "CALMA", "TIERRA"]
  return {
    title: lang === "es" ? `Una Querencia secreta para ${recipientName}` : `A secret Querencia for ${recipientName}`,
    region,
    tier: unlocked ? "pass" : "free-preview",
    offlineReady: true,
    stops: stops.map((s, idx) => ({
      step: idx + 1,
      password: keywords[idx % keywords.length],
      clue:
        lang === "es"
          ? `Pista para ${s.town}: ${s.bestTime.es}`
          : `Clue for ${s.town}: ${s.bestTime.en}`,
      reveal: {
        name: s.name,
        coords: s.coords,
        blurb: s.blurb[lang] || s.blurb.es,
        source: s.link.href,
      },
    })),
    ...(!unlocked ? { upgrade: buildUpgradePrompt(lang) } : {}),
  }
}

const TOOLS = [
  {
    name: "search_secret_places",
    description: "Search Querencia's verified secret places across Mexico by region, mood/vibe, or keyword.",
    inputSchema: {
      type: "object",
      properties: {
        region: { type: "string", enum: ["cdmx", "morelos", "valle", "oaxaca", "vallarta", "peninsula"] },
        vibe: { type: "string", enum: ["agua", "silencio", "arquitectura", "montana", "costa"] },
        query: { type: "string" },
        lang: { type: "string", enum: ["es", "en"], default: "es" },
        licenseKey: { type: "string", description: "Optional Querencia Pass license key (QRN-...)" },
      },
    },
  },
  {
    name: "get_place_insider_guide",
    description: "Get full offline GPS coordinates, best time, insider note, permit alerts, and verified source for a Mexican place.",
    inputSchema: {
      type: "object",
      required: ["placeId"],
      properties: {
        placeId: { type: "string" },
        lang: { type: "string", enum: ["es", "en"], default: "es" },
        licenseKey: { type: "string" },
      },
    },
  },
  {
    name: "build_mexico_route",
    description: "Build a multi-day verified secret Mexico itinerary with offline GPS coordinates and insider timing.",
    inputSchema: {
      type: "object",
      properties: {
        regions: { type: "array", items: { type: "string" } },
        days: { type: "number", minimum: 1, maximum: 7 },
        vibe: { type: "string", enum: ["agua", "silencio", "arquitectura", "montana", "costa"] },
        lang: { type: "string", enum: ["es", "en"], default: "es" },
        licenseKey: { type: "string" },
      },
    },
  },
  {
    name: "create_surprise_reveal_template",
    description: "Generate a password-locked stop-by-stop surprise Mexico trip reveal JSON template.",
    inputSchema: {
      type: "object",
      properties: {
        recipientName: { type: "string" },
        region: { type: "string", enum: ["cdmx", "morelos", "valle", "oaxaca", "vallarta", "peninsula"] },
        lang: { type: "string", enum: ["es", "en"], default: "es" },
        licenseKey: { type: "string" },
      },
    },
  },
  {
    name: "check_querencia_pass_status",
    description: "Check whether Querencia Pass is unlocked or retrieve the checkout link to unlock all Secret Drops.",
    inputSchema: {
      type: "object",
      properties: {
        licenseKey: { type: "string" },
        lang: { type: "string", enum: ["es", "en"], default: "es" },
      },
    },
  },
]

function handleToolCall(name, args) {
  switch (name) {
    case "search_secret_places":
      return searchSecretPlaces(args)
    case "get_place_insider_guide":
      return getPlaceInsiderGuide(args)
    case "build_mexico_route":
      return buildMexicoRoute(args)
    case "create_surprise_reveal_template":
      return createSurpriseRevealTemplate(args)
    case "check_querencia_pass_status":
      return checkPassStatus(args)
    default:
      throw new Error(`Unknown tool: ${name}`)
  }
}

function startStdioServer() {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity })
  rl.on("line", (line) => {
    const trimmed = line.trim()
    if (!trimmed) return
    let msg
    try {
      msg = JSON.parse(trimmed)
    } catch {
      return
    }
    const respond = (result, error) => {
      if (msg.id === undefined) return
      const payload = error
        ? { jsonrpc: "2.0", id: msg.id, error }
        : { jsonrpc: "2.0", id: msg.id, result }
      process.stdout.write(`${JSON.stringify(payload)}\n`)
    }

    if (msg.method === "initialize") {
      respond({
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "@querencia/mcp", version: "1.1.0" },
      })
    } else if (msg.method === "tools/list") {
      respond({ tools: TOOLS })
    } else if (msg.method === "tools/call") {
      try {
        const output = handleToolCall(msg.params?.name, msg.params?.arguments || {})
        respond({ content: [{ type: "text", text: JSON.stringify(output, null, 2) }] })
      } catch (err) {
        respond(null, { code: -32602, message: err.message })
      }
    } else {
      respond(null, { code: -32601, message: `Method not found: ${msg.method}` })
    }
  })
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  startStdioServer()
}
