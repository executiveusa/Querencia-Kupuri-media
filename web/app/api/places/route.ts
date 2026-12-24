import { NextResponse, type NextRequest } from "next/server"

import { BRAND, isLocale, type Locale } from "@/brand.config"
import { PLACES, REGIONS, VIBES, type RegionId, type VibeId } from "@/content/places"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const region = searchParams.get("region") as RegionId | null
  const vibe = searchParams.get("vibe") as VibeId | null
  const q = searchParams.get("q")?.trim().toLowerCase() || ""
  const langParam = searchParams.get("lang") || undefined
  const lang: Locale = isLocale(langParam) ? langParam : "es"

  const places = PLACES.filter((p) => {
    if (region && p.region !== region) return false
    if (vibe && !p.vibes.includes(vibe)) return false
    if (q) {
      const hay = `${p.name} ${p.town} ${p.blurb.es} ${p.blurb.en}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  }).map((p) => ({
    id: p.id,
    name: p.name,
    region: p.region,
    town: p.town,
    vibes: p.vibes,
    tier: p.tier,
    coords: p.coords,
    bestTime: p.bestTime[lang],
    blurb: p.blurb[lang],
    insiderTip: p.insiderTip[lang],
    permitNote: p.permitNote?.[lang] || null,
    source: p.link,
    retrievedAt: p.retrievedAt,
  }))

  return NextResponse.json(
    {
      brand: BRAND.name,
      studio: BRAND.studio,
      lang,
      count: places.length,
      regions: REGIONS.map((r) => ({ id: r.id, name: r.name[lang] })),
      vibes: VIBES.map((v) => ({ id: v.id, label: v.label[lang] })),
      places,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
      },
    },
  )
}
