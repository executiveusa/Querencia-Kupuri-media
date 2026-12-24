import test from "node:test"
import assert from "node:assert/strict"

import {
  buildMexicoRoute,
  createSurpriseRevealTemplate,
  getPlaceInsiderGuide,
  loadPlaces,
  searchSecretPlaces,
} from "./index.mjs"

test("all places have verified source URLs and valid GPS coordinates", () => {
  const places = loadPlaces()
  assert.ok(places.length >= 20, "expected at least 20 curated places")
  for (const p of places) {
    assert.match(p.link.href, /^https:\/\//, `place ${p.id} must have https source`)
    assert.ok(typeof p.coords.lat === "number" && typeof p.coords.lng === "number")
    assert.ok(p.retrievedAt, `place ${p.id} must have retrievedAt`)
  }
})

test("searchSecretPlaces filters by region and vibe", () => {
  const results = searchSecretPlaces({ region: "morelos", vibe: "agua", lang: "es" })
  assert.ok(results.length >= 2)
  assert.ok(results.every((r) => r.region === "morelos" && r.vibes.includes("agua")))
})

test("getPlaceInsiderGuide returns mapsUrl and insiderTip", () => {
  const guide = getPlaceInsiderGuide({ placeId: "las-huertas", lang: "en" })
  assert.equal(guide.name, "Balneario Las Huertas")
  assert.match(guide.mapsUrl, /google\.com\/maps/)
  assert.ok(guide.insiderTip.length > 10)
})

test("buildMexicoRoute returns multi-day verified itinerary", () => {
  const route = buildMexicoRoute({ regions: ["cdmx", "morelos"], days: 3, lang: "es" })
  assert.equal(route.brand, "Querencia")
  assert.ok(route.itinerary.length >= 2)
})

test("createSurpriseRevealTemplate generates password-locked stops", () => {
  const tpl = createSurpriseRevealTemplate({ recipientName: "Yvette", region: "morelos", lang: "es" })
  assert.ok(tpl.stops.length >= 3)
  assert.ok(tpl.stops[0].password)
})
