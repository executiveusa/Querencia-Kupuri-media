"use client"

import { useEffect, useMemo, useState } from "react"

import { BRAND } from "@/brand.config"
import type { Dictionary } from "@/content/i18n"
import { PLACES, REGIONS, VIBES, type Place, type RegionId, type VibeId } from "@/content/places"
import { loadPassportIds, savePassportIds } from "@/lib/offline-db"

function exportPassportStoryCard(places: Place[], locale: "es" | "en") {
  const canvas = document.createElement("canvas")
  canvas.width = 1080
  canvas.height = 1920
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  // Deep obsidian editorial background with subtle terracotta glow
  const bg = ctx.createLinearGradient(0, 0, 1080, 1920)
  bg.addColorStop(0, "#141210")
  bg.addColorStop(0.55, "#0b0a09")
  bg.addColorStop(1, "#24130d")
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1080, 1920)

  // Hairline editorial frame
  ctx.strokeStyle = "rgba(245, 243, 239, 0.16)"
  ctx.lineWidth = 2
  ctx.strokeRect(56, 56, 968, 1808)

  // Header
  ctx.fillStyle = "#e89872"
  ctx.font = "600 28px -apple-system, BlinkMacSystemFont, sans-serif"
  ctx.fillText(locale === "es" ? "MI PASAPORTE SECRETO · MÉXICO" : "MY SECRET PASSPORT · MEXICO", 104, 150)

  ctx.fillStyle = "#f5f5f7"
  ctx.font = "600 96px -apple-system, BlinkMacSystemFont, sans-serif"
  ctx.fillText("QUERENCIA", 104, 260)

  ctx.fillStyle = "rgba(245, 245, 247, 0.72)"
  ctx.font = "400 32px -apple-system, BlinkMacSystemFont, sans-serif"
  ctx.fillText(
    locale === "es" ? "El lugar donde más te sientes tú mismo." : "The place where you feel most yourself.",
    104,
    318,
  )

  // Divider
  ctx.fillStyle = "rgba(232, 152, 114, 0.5)"
  ctx.fillRect(104, 368, 120, 4)

  // Saved places list (up to 7 fits cleanly in 9:16)
  const shown = places.slice(0, 7)
  let y = 468
  shown.forEach((place, idx) => {
    ctx.fillStyle = "#e89872"
    ctx.font = "600 26px -apple-system, BlinkMacSystemFont, sans-serif"
    ctx.fillText(String(idx + 1).padStart(2, "0"), 104, y)

    ctx.fillStyle = "#f5f5f7"
    ctx.font = "600 40px -apple-system, BlinkMacSystemFont, sans-serif"
    ctx.fillText(place.name.slice(0, 34), 168, y)

    ctx.fillStyle = "rgba(245, 245, 247, 0.65)"
    ctx.font = "400 26px -apple-system, BlinkMacSystemFont, sans-serif"
    ctx.fillText(
      `${place.town} · ${place.coords.lat.toFixed(3)}, ${place.coords.lng.toFixed(3)}`,
      168,
      y + 42,
    )

    ctx.fillStyle = "rgba(245, 243, 239, 0.1)"
    ctx.fillRect(104, y + 74, 872, 1)
    y += 168
  })

  // Footer
  ctx.fillStyle = "rgba(245, 245, 247, 0.55)"
  ctx.font = "500 26px -apple-system, BlinkMacSystemFont, sans-serif"
  ctx.fillText(`${BRAND.name} · ${BRAND.studio} · Offline Atlas`, 104, 1796)

  const link = document.createElement("a")
  link.download = `querencia-passport-${locale}.png`
  link.href = canvas.toDataURL("image/png")
  link.click()
}

export function SecretAtlas({ dict }: { dict: Dictionary }) {
  const lang = dict.locale
  const [region, setRegion] = useState<RegionId | "all">("all")
  const [vibe, setVibe] = useState<VibeId | "all">("all")
  const [query, setQuery] = useState("")
  const [passportIds, setPassportIds] = useState<string[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    loadPassportIds().then(setPassportIds)
  }, [])

  const toggleSave = async (id: string) => {
    const next = passportIds.includes(id) ? passportIds.filter((x) => x !== id) : [...passportIds, id]
    setPassportIds(next)
    await savePassportIds(next)
  }

  const clearPassport = async () => {
    setPassportIds([])
    await savePassportIds([])
  }

  const copyCoords = async (place: Place) => {
    const text = `${place.coords.lat.toFixed(4)}, ${place.coords.lng.toFixed(4)}`
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // ignore clipboard errors
    }
    setCopiedId(place.id)
    setTimeout(() => setCopiedId((curr) => (curr === place.id ? null : curr)), 1800)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PLACES.filter((p) => {
      if (region !== "all" && p.region !== region) return false
      if (vibe !== "all" && !p.vibes.includes(vibe)) return false
      if (q) {
        const hay = `${p.name} ${p.town} ${p.blurb[lang]}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [region, vibe, query, lang])

  const passportPlaces = useMemo(
    () => passportIds.map((id) => PLACES.find((p) => p.id === id)).filter((p): p is Place => Boolean(p)),
    [passportIds],
  )

  return (
    <div className="atlas">
      {/* Offline-capable interactive Mexico region map + filter bar */}
      <div className="atlas-top">
        <div className="mexico-map" aria-label={dict.atlas.eyebrow}>
          <svg viewBox="0 0 100 100" className="mexico-map__svg" role="img" aria-label="Mapa de regiones de México">
            {/* Minimal stylized Mexico silhouette path (100% offline vector) */}
            <path
              d="M12,18 L24,22 L38,26 L46,32 L54,30 L60,38 L62,48 L70,56 L78,54 L88,48 L92,54 L85,63 L76,66 L72,74 L63,78 L52,72 L40,66 L32,56 L26,44 L18,34 L10,24 Z"
              className="mexico-map__land"
            />
            {REGIONS.map((r) => {
              const active = region === r.id
              const count = PLACES.filter((p) => p.region === r.id).length
              return (
                <g
                  key={r.id}
                  className={`mexico-map__pin ${active ? "is-active" : ""}`}
                  onClick={() => setRegion(active ? "all" : r.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setRegion(active ? "all" : r.id)
                    }
                  }}
                  aria-label={`${r.name[lang]} (${count})`}
                >
                  <circle cx={r.mapPos.x} cy={r.mapPos.y} r={active ? 4.2 : 2.8} className="mexico-map__dot" />
                  <text x={r.mapPos.x} y={r.mapPos.y - 5} textAnchor="middle" className="mexico-map__label">
                    {r.short[lang]}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="atlas-controls">
          <div className="atlas-search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.atlas.searchPlaceholder}
              aria-label={dict.atlas.searchPlaceholder}
              className="atlas-search__input"
            />
          </div>

          <div className="chip-row" role="group" aria-label="Regions">
            <button
              type="button"
              className={`chip ${region === "all" ? "is-active" : ""}`}
              onClick={() => setRegion("all")}
            >
              {dict.atlas.allRegions} ({PLACES.length})
            </button>
            {REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`chip ${region === r.id ? "is-active" : ""}`}
                onClick={() => setRegion(r.id)}
              >
                {r.short[lang]}
              </button>
            ))}
          </div>

          <div className="chip-row" role="group" aria-label="Moods">
            <button
              type="button"
              className={`chip chip--subtle ${vibe === "all" ? "is-active" : ""}`}
              onClick={() => setVibe("all")}
            >
              {dict.atlas.allVibes}
            </button>
            {VIBES.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`chip chip--subtle ${vibe === v.id ? "is-active" : ""}`}
                onClick={() => setVibe(v.id)}
              >
                {v.label[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Places Grid */}
      {filtered.length === 0 ? (
        <p className="atlas-empty muted">{dict.atlas.empty}</p>
      ) : (
        <ul className="atlas-grid">
          {filtered.map((place) => {
            const saved = passportIds.includes(place.id)
            const expanded = expandedId === place.id
            const isPass = place.tier === "pass"
            const mapHref = `https://www.google.com/maps/search/?api=1&query=${place.coords.lat},${place.coords.lng}`

            return (
              <li key={place.id} className={`place-card ${saved ? "is-saved" : ""}`}>
                <div className="place-card__head">
                  <span className={`badge ${isPass ? "badge--pass" : "badge--free"}`}>
                    {isPass ? dict.atlas.passTag : dict.atlas.freeTag}
                  </span>
                  <span className="place-card__town">{place.town}</span>
                </div>

                <h3 className="place-card__title">{place.name}</h3>
                <p className="place-card__blurb">{place.blurb[lang]}</p>

                <div className="place-card__meta">
                  <span>
                    <strong>{dict.atlas.bestTimeLabel}:</strong> {place.bestTime[lang]}
                  </span>
                  {place.permitNote && <span className="place-card__permit">{place.permitNote[lang]}</span>}
                </div>

                {expanded && (
                  <div className="place-card__insider">
                    <p className="place-card__insider-label">{dict.atlas.insiderLabel}</p>
                    {isPass ? (
                      <p className="small">
                        {place.insiderTip[lang]}{" "}
                        <a href="#pass" className="link">
                          {dict.atlas.unlockTip} →
                        </a>
                      </p>
                    ) : (
                      <p className="small">{place.insiderTip[lang]}</p>
                    )}
                    <p className="small muted">
                      GPS: {place.coords.lat.toFixed(4)}, {place.coords.lng.toFixed(4)}
                    </p>
                  </div>
                )}

                <div className="place-card__actions">
                  <button
                    type="button"
                    className={`btn btn--small ${saved ? "btn--solid" : "btn--quiet"}`}
                    onClick={() => toggleSave(place.id)}
                  >
                    {saved ? dict.atlas.saved : dict.atlas.save}
                  </button>
                  <button
                    type="button"
                    className="btn btn--small btn--ghost"
                    onClick={() => setExpandedId(expanded ? null : place.id)}
                  >
                    {dict.atlas.insiderLabel}
                  </button>
                  <button type="button" className="btn btn--small btn--ghost" onClick={() => copyCoords(place)}>
                    {copiedId === place.id ? dict.atlas.copiedCoords : dict.atlas.copyCoords}
                  </button>
                  <a href={mapHref} target="_blank" rel="noopener noreferrer" className="btn btn--small btn--ghost">
                    {dict.atlas.openMaps} ↗
                  </a>
                </div>

                <div className="place-card__foot">
                  <a href={place.link.href} target="_blank" rel="noopener noreferrer" className="place-card__source">
                    {dict.atlas.sourceLabel}: {dict.atlas.linkKinds[place.link.kind]} ↗
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {/* Mi Querencia Passport Offline Tray */}
      <div id="pasaporte" className="passport-box">
        <div className="passport-box__head">
          <div>
            <p className="eyebrow">{dict.passport.eyebrow}</p>
            <h3 className="passport-box__title">
              {passportPlaces.length > 0
                ? `${passportPlaces.length} ${dict.passport.countSuffix}`
                : dict.passport.title}
            </h3>
            <p className="small muted">{dict.passport.offlineStored}</p>
          </div>
          {passportPlaces.length > 0 && (
            <div className="passport-box__actions">
              <button
                type="button"
                className="btn btn--solid btn--small"
                onClick={() => exportPassportStoryCard(passportPlaces, lang)}
              >
                {dict.passport.exportCard}
              </button>
              <button type="button" className="btn btn--quiet btn--small" onClick={clearPassport}>
                {dict.passport.clear}
              </button>
            </div>
          )}
        </div>

        {passportPlaces.length === 0 ? (
          <p className="muted">{dict.passport.empty}</p>
        ) : (
          <ul className="passport-list">
            {passportPlaces.map((p) => (
              <li key={p.id} className="passport-item">
                <div>
                  <strong>{p.name}</strong>
                  <span className="small muted">
                    {" "}
                    · {p.town} ({p.coords.lat.toFixed(3)}, {p.coords.lng.toFixed(3)})
                  </span>
                </div>
                <button type="button" className="passport-remove" onClick={() => toggleSave(p.id)} aria-label="Remove">
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="small muted atlas-checked">{dict.atlas.checked}</p>
    </div>
  )
}
