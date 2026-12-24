#!/usr/bin/env node
// @querencia/mcp — Portable Model Context Protocol (MCP) stdio server (zero external deps).
// Exposes verified secret places of Mexico so frontier AI models never hallucinate venues.

import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { createInterface } from "node:readline"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_PATH = join(__dirname, "places.json")

export function loadPlaces() {
  return JSON.parse(readFileSync(DATA_PATH, "utf8"))
}

export function searchSecretPlaces({ region, vibe, query, lang = "es" } = {}) {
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
    .map((p) => ({
      id: p.id,
      name: p.name,
      region: p.region,
      town: p.town,
      vibes: p.vibes,
      tier: p.tier,
      coords: p.coords,
      bestTime: p.bestTime[lang] || p.bestTime.es,
      blurb: p.blurb[lang] || p.blurb.es,
      source: p.link,
      retrievedAt: p.retrievedAt,
    }))
}

export function getPlaceInsiderGuide({ placeId, lang = "es" } = {}) {
  const place = loadPlaces().find((p) => p.id === placeId)
  if (!place) return { error: `Place not found: ${placeId}` }
  return {
    id: place.id,
    name: place.name,
    town: place.town,
    region: place.region,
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

export function buildMexicoRoute({ regions = ["cdmx", "morelos"], days = 3, vibe, lang = "es" } = {}) {
  const places = loadPlaces().filter((p) => {
    if (regions.length > 0 && !regions.includes(p.region)) return false
    if (vibe && !p.vibes.includes(vibe)) return false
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
    offlineTip:
      lang === "es"
        ? "Guarda estas coordenadas en Querencia PWA antes de salir a carretera o sierra."
        : "Save these coordinates in the Querencia PWA before heading into the sierra or coast.",
    days: itinerary.length,
    itinerary,
  }
}

export function createSurpriseRevealTemplate({ recipientName = "Invitado", region = "morelos", lang = "es" } = {}) {
  const stops = loadPlaces()
    .filter((p) => p.region === region)
    .slice(0, 4)
  const keywords = ["AGUA", "NIEBLA", "SOL", "CALMA"]
  return {
    title: lang === "es" ? `Una Querencia secreta para ${recipientName}` : `A secret Querencia for ${recipientName}`,
    region,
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
        serverInfo: { name: "@querencia/mcp", version: "1.0.0" },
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
