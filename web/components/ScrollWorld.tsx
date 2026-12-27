"use client"

import { useEffect, useRef, useState } from "react"

import { BRAND } from "@/brand.config"
import type { ScrollJourneyData } from "@/content/journey"

const BRAND_LETTERS = BRAND.name.toUpperCase().split("")

// Native-scroll layered ScrollWorld:
// - Zero scroll-jacking (uses standard document flow + CSS position:sticky)
// - Zero hydration height shift (hash links like /es?regalo=1#armar always land accurately)
// - Zero black dead zone between the final scene and #galeria
// - Dramatic animated "QUERENCIA" kinetic entrance on frame 1
// - Full prefers-reduced-motion fallback
export function ScrollWorld({
  data,
  definition,
  offlineBadge,
}: {
  data: ScrollJourneyData
  definition: string
  offlineBadge: string
}) {
  const sectionRefs = useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Track active scene + subtle GPU-only parallax offset on native scroll
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0

    const update = () => {
      frame = 0
      const vh = window.innerHeight || 1
      let closestIdx = 0
      let closestDist = Infinity

      sectionRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const centerDist = Math.abs(rect.top + rect.height * 0.5 - vh * 0.5)
        if (centerDist < closestDist) {
          closestDist = centerDist
          closestIdx = idx
        }
        if (!reduced) {
          // Normalized progress [-1, 1] across viewport for smooth depth layers
          const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh))
          el.style.setProperty("--p", progress.toFixed(4))
        }
      })
      setActiveIndex(closestIdx)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const scrollToScene = (idx: number) => {
    const el = sectionRefs.current[idx]
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="q-cinema" aria-label={data.label}>
      {/* Desktop dot rail + mobile compact progress bar */}
      <nav className="q-rail" aria-label={data.label}>
        {data.scenes.map((scene, idx) => (
          <button
            key={scene.id}
            type="button"
            className={`q-rail__dot ${activeIndex === idx ? "is-active" : ""}`}
            onClick={() => scrollToScene(idx)}
            aria-label={scene.label}
            aria-current={activeIndex === idx ? "step" : undefined}
          >
            <span className="q-rail__label">{scene.label}</span>
            <span className="q-rail__pip" aria-hidden />
          </button>
        ))}
      </nav>

      {data.scenes.map((scene, idx) => (
        <section
          key={scene.id}
          ref={(el) => {
            sectionRefs.current[idx] = el
          }}
          id={`scene-${scene.id}`}
          className={`q-scene ${scene.isEntrance ? "q-scene--entrance" : ""} ${scene.isClosing ? "q-scene--closing" : ""} ${entered ? "is-entered" : ""}`}
          style={{ ["--scene-accent" as string]: scene.accent }}
        >
          <div className="q-scene__sticky">
            {/* Layer 1: Background editorial plate with smooth native-scroll depth */}
            <div className="q-scene__media" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={scene.image}
                alt=""
                loading={idx <= 1 ? "eager" : "lazy"}
                decoding={idx === 0 ? "sync" : "async"}
                className="q-scene__img"
                style={{ ["--mobile-focal" as string]: scene.mobileFocal }}
              />
              <div className="q-scene__scrim" />
              <div className="q-scene__grain" />
            </div>

            {/* Layer 2: Foreground typography & interactive entry */}
            <div className="q-scene__inner">
              {scene.isEntrance ? (
                <div className="q-entrance">
                  <div className="q-entrance__meta">
                    <span className="q-pill q-pill--offline">{offlineBadge}</span>
                    <span className="q-phonetic">{BRAND.phonetic}</span>
                  </div>

                  <h1 className="q-wordmark-hero" aria-label={BRAND.name}>
                    {BRAND_LETTERS.map((char, i) => (
                      <span
                        key={`${char}-${i}`}
                        className="q-wordmark-hero__char"
                        style={{ ["--i" as string]: i }}
                        aria-hidden
                      >
                        {char}
                      </span>
                    ))}
                  </h1>

                  <p className="q-definition">{definition}</p>
                  <p className="q-scene__body q-scene__body--hero">{scene.body}</p>

                  {scene.cta && (
                    <div className="q-scene__actions">
                      <a href={scene.cta.primary.href} className="btn btn--solid">
                        {scene.cta.primary.label}
                      </a>
                      {scene.cta.secondary && (
                        <a href={scene.cta.secondary.href} className="btn btn--glass">
                          {scene.cta.secondary.label}
                        </a>
                      )}
                    </div>
                  )}

                  <div className="q-scroll-cue" aria-hidden>
                    <span className="q-scroll-cue__line" />
                    <span className="q-scroll-cue__text">{data.hint}</span>
                  </div>
                </div>
              ) : (
                <div className="q-scene__copy">
                  <p className="q-scene__eyebrow">
                    <span className="q-scene__step">{String(idx + 1).padStart(2, "0")}</span>
                    {scene.eyebrow}
                  </p>
                  <h2 className="q-scene__title">{scene.title}</h2>
                  <p className="q-scene__body">{scene.body}</p>
                  {scene.tags && scene.tags.length > 0 && (
                    <ul className="q-scene__tags">
                      {scene.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                  {scene.cta && (
                    <div className="q-scene__actions">
                      <a href={scene.cta.primary.href} className="btn btn--solid">
                        {scene.cta.primary.label}
                      </a>
                      {scene.cta.secondary && (
                        <a href={scene.cta.secondary.href} className="btn btn--glass">
                          {scene.cta.secondary.label}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="q-scene__footer">
                <span className="q-scene__art-label">{data.artCredit}</span>
                <span className="q-scene__mobile-progress" aria-hidden>
                  {String(idx + 1).padStart(2, "0")} / {String(data.scenes.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
