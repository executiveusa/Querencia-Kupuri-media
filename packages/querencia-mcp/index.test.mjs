import { createHmac } from "node:crypto"
import test from "node:test"
import assert from "node:assert/strict"

import {
  buildMexicoRoute,
  checkPassStatus,
  createSurpriseRevealTemplate,
  getPlaceInsiderGuide,
  loadPlaces,
  searchSecretPlaces,
} from "./index.mjs"

function mintTestKey(tier = "pass") {
  const payload = { tier, email: "test@kupurimedia.com", issuedAt: "2026-12-26T00:00:00Z" }
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")
  const body = `QRN-${tier.toUpperCase()}-${encoded}`
  const sig = createHmac("sha256", "querencia-dev-secret-change-in-prod")
    .update(body)
    .digest("hex")
    .slice(0, 16)
    .toUpperCase()
  return `${body}.${sig}`
}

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

test("free place returns full insider guide without license key", () => {
  const guide = getPlaceInsiderGuide({ placeId: "las-huertas", lang: "en" })
  assert.equal(guide.name, "Balneario Las Huertas")
  assert.match(guide.mapsUrl, /google\.com\/maps/)
  assert.ok(guide.insiderTip.length > 10)
})

test("pass-tier Secret Drop returns upgrade prompt when locked and unlocks with valid key", () => {
  const locked = getPlaceInsiderGuide({ placeId: "casa-barragan", lang: "en" })
  assert.equal(locked.upgrade?.locked, true)
  assert.equal(locked.insiderTip, undefined)

  const key = mintTestKey("pass")
  const unlocked = getPlaceInsiderGuide({ placeId: "casa-barragan", lang: "en", licenseKey: key })
  assert.equal(unlocked.upgrade, undefined)
  assert.ok(unlocked.insiderTip.length > 10)
  assert.match(unlocked.mapsUrl, /google\.com\/maps/)
})

test("checkPassStatus reports free vs unlocked correctly", () => {
  assert.equal(checkPassStatus({ lang: "en" }).unlocked, false)
  assert.equal(checkPassStatus({ licenseKey: mintTestKey("pass"), lang: "en" }).unlocked, true)
})

test("buildMexicoRoute and createSurpriseRevealTemplate work for free and pass tiers", () => {
  const freeRoute = buildMexicoRoute({ regions: ["cdmx", "morelos"], days: 3, lang: "es" })
  assert.equal(freeRoute.tier, "free")
  assert.ok(freeRoute.upgrade?.locked)

  const passRoute = buildMexicoRoute({
    regions: ["cdmx", "morelos"],
    days: 3,
    lang: "es",
    licenseKey: mintTestKey("pass"),
  })
  assert.equal(passRoute.tier, "pass")
  assert.equal(passRoute.upgrade, undefined)

  const tpl = createSurpriseRevealTemplate({
    recipientName: "Yvette",
    region: "morelos",
    lang: "es",
    licenseKey: mintTestKey("pass"),
  })
  assert.ok(tpl.stops.length >= 3)
  assert.ok(tpl.stops[0].password)
})
