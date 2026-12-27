"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { BRAND, type Locale } from "@/brand.config"
import type { Dictionary } from "@/content/i18n"

function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es"
}

export function SiteHeader({ dict, path = "", watch }: { dict: Dictionary; path?: string; watch?: string }) {
  const locale = dict.locale
  const [tone, setTone] = useState<"dark" | "light">(watch ? "dark" : "light")
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    const syncOnline = () => setOffline(!navigator.onLine)
    syncOnline()
    window.addEventListener("online", syncOnline)
    window.addEventListener("offline", syncOnline)
    return () => {
      window.removeEventListener("online", syncOnline)
      window.removeEventListener("offline", syncOnline)
    }
  }, [])

  useEffect(() => {
    if (!watch) return
    const target = document.getElementById(watch)
    if (!target) return
    let frame = 0
    const update = () => {
      frame = 0
      // Switch cleanly as soon as #galeria approaches the header edge (eliminates dark-bar lag)
      const rect = target.getBoundingClientRect()
      setTone(rect.top <= 72 ? "light" : "dark")
    }
    const onChange = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onChange, { passive: true })
    window.addEventListener("resize", onChange, { passive: true })
    return () => {
      window.removeEventListener("scroll", onChange)
      window.removeEventListener("resize", onChange)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [watch])

  return (
    <header className="site-header" data-tone={tone}>
      <div className="site-header__inner">
        <Link href={`/${locale}`} className="wordmark">
          {BRAND.name}
        </Link>
        <nav aria-label={dict.nav.main} className="site-header__nav">
          {offline && (
            <span className="q-offline-chip" role="status">
              {dict.offline.badgeActive}
            </span>
          )}
          <a href={`/${locale}#atlas`} className="header-link">
            {dict.nav.atlas}
          </a>
          <Link href={`/${locale}/regalo`} className="header-link header-link--desktop">
            {dict.nav.gift}
          </Link>
          <Link
            href={`/${otherLocale(locale)}${path}`}
            hrefLang={otherLocale(locale)}
            lang={otherLocale(locale)}
            className="lang"
            aria-label={dict.nav.otherLocaleLabel}
          >
            {dict.nav.otherLocale}
          </Link>
          <a href={`/${locale}#pass`} className="btn btn--solid btn--small">
            {dict.nav.pass}
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Credit({ dict }: { dict: Dictionary }) {
  const { name, role, url } = BRAND.credit
  const who = name || dict.footer.creditPending
  return (
    <p className="credit">
      {dict.caso.creditLabel}:{" "}
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="link">
          {who}
        </a>
      ) : (
        <strong>{who}</strong>
      )}
      {role ? <span className="muted"> · {role}</span> : null}
    </p>
  )
}

export function SiteFooter({ dict, path = "" }: { dict: Dictionary; path?: string }) {
  const locale = dict.locale
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="wordmark">{BRAND.name}</p>
          <p className="small muted">{dict.footer.tagline}</p>
          <Credit dict={dict} />
          <p className="small muted">{dict.footer.truth}</p>
        </div>
        <ul className="footer-links">
          <li>
            <a href={`/${locale}#atlas`}>{dict.nav.atlas}</a>
          </li>
          <li>
            <Link href={`/${locale}/regalo`}>{dict.footer.gift}</Link>
          </li>
          <li>
            <Link href={`/${locale}/caso`}>{dict.footer.caseStudy}</Link>
          </li>
          <li>
            <a href="/llms.txt">{dict.footer.agentPlugin}</a>
          </li>
          <li>
            <Link href={`/${otherLocale(locale)}${path}`} hrefLang={otherLocale(locale)} lang={otherLocale(locale)}>
              {dict.nav.otherLocaleLabel}
            </Link>
          </li>
          <li>
            <a href={`mailto:${BRAND.contactEmail}`}>
              {dict.footer.contact}: {BRAND.contactEmail}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
