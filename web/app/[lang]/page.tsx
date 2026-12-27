import Link from "next/link"

import type { Locale } from "@/brand.config"
import { LeadForm } from "@/components/LeadForm"
import { OfflineManager } from "@/components/OfflineManager"
import { PassSection } from "@/components/PassSection"
import { ScrollWorld } from "@/components/ScrollWorld"
import { SecretAtlas } from "@/components/SecretAtlas"
import { SiteFooter, SiteHeader } from "@/components/SiteChrome"
import { getDictionary } from "@/content/i18n"
import { buildJourneyData } from "@/content/journey"

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Locale }
  const dict = getDictionary(lang)

  return (
    <>
      <a href="#atlas" className="skip">
        {dict.nav.skip}
      </a>
      <SiteHeader dict={dict} watch="galeria" />
      <main>
        <ScrollWorld
          data={buildJourneyData(dict)}
          definition={dict.journey.definition}
          offlineBadge={dict.offline.readyBadge}
        />

        <div id="galeria" className="gallery">
          <div className="wrap">
            <OfflineManager dict={dict} />
          </div>

          <section id="atlas" className="section section--atlas" aria-labelledby="atlas-title">
            <div className="wrap">
              <p className="eyebrow">{dict.atlas.eyebrow}</p>
              <h2 id="atlas-title" className="display">
                {dict.atlas.title}
              </h2>
              <p className="lede muted">{dict.atlas.intro}</p>
              <SecretAtlas dict={dict} />
            </div>
          </section>

          <section id="como" className="section section--mist" aria-labelledby="como-title">
            <div className="wrap">
              <p className="eyebrow">{dict.how.eyebrow}</p>
              <h2 id="como-title" className="display">
                {dict.how.title}
              </h2>
              <ol className="steps">
                {dict.how.steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="steps__n" aria-hidden>
                      {index + 1}
                    </span>
                    <h3>{step.title}</h3>
                    <p className="muted">{step.body}</p>
                  </li>
                ))}
              </ol>
              <Link href={`/${lang}/regalo`} className="link link--arrow">
                {dict.how.demo}
              </Link>
            </div>
          </section>

          <PassSection dict={dict} />

          <section id="armar" className="section" aria-labelledby="armar-title">
            <div className="wrap narrow">
              <p className="eyebrow">{dict.form.eyebrow}</p>
              <h2 id="armar-title" className="display">
                {dict.form.title}
              </h2>
              <p className="lede muted">{dict.form.intro}</p>
              <LeadForm dict={dict} />
            </div>
          </section>

          <SiteFooter dict={dict} />
        </div>
      </main>
    </>
  )
}
