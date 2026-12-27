import Link from "next/link"

import { BRAND, isGiftCheckoutConfigured, isPassCheckoutConfigured } from "@/brand.config"
import { PassUnlockBar } from "@/components/PassUnlockBar"
import type { Dictionary } from "@/content/i18n"

export function PassSection({ dict }: { dict: Dictionary }) {
  const lang = dict.locale
  const t = dict.pass

  return (
    <section id="pass" className="section section--dark" aria-labelledby="pass-title">
      <div className="wrap">
        <p className="eyebrow eyebrow--light">{t.eyebrow}</p>
        <h2 id="pass-title" className="display">
          {t.title}
        </h2>
        <p className="lede lede--dark">{t.intro}</p>

        <div className="pass-grid">
          {t.cards.map((card) => {
            const isPass = card.id === "pass"
            const configured = isPass ? isPassCheckoutConfigured : isGiftCheckoutConfigured
            const href = isPass
              ? configured
                ? BRAND.monetization.offlinePassUrl
                : "#armar"
              : configured
                ? BRAND.monetization.surpriseKitUrl
                : `/${lang}/regalo`
            const external = configured

            return (
              <article key={card.id} className={`pass-card ${isPass ? "pass-card--featured" : ""}`}>
                <span className="pass-card__badge">{card.badge}</span>
                <h3 className="pass-card__name">{card.name}</h3>
                <p className="pass-card__price">
                  <strong>{card.price}</strong> <span className="pass-card__alt">{card.priceAlt}</span>
                </p>
                <p className="pass-card__desc">{card.desc}</p>
                <ul className="pass-card__list">
                  {card.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn--solid btn--wide">
                    {card.cta} ↗
                  </a>
                ) : href.startsWith("#") ? (
                  <a href={href} className="btn btn--solid btn--wide">
                    {card.ctaPending}
                  </a>
                ) : (
                  <Link href={href} className="btn btn--glass btn--wide">
                    {card.ctaPending}
                  </Link>
                )}
              </article>
            )
          })}
        </div>

        <PassUnlockBar locale={lang} />

        <div className="agent-banner">
          <div className="agent-banner__copy">
            <p className="eyebrow eyebrow--light">{t.agentCodeLabel}</p>
            <h3>{t.agentBannerTitle}</h3>
            <p className="lede--dark">{t.agentBannerBody}</p>
          </div>
          <div className="agent-banner__code">
            <code>npx -y @querencia/mcp</code>
            <div className="agent-banner__links">
              <a href="/llms.txt" className="link link--light">
                {t.agentCta} ↗
              </a>
              <a href="/openapi.json" className="link link--light">
                OpenAPI 3.1 ↗
              </a>
              <Link href="/api/places" className="link link--light">
                JSON API ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
