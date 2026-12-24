// One file per brand deployment. Values that differ per environment (WhatsApp, Stripe/Lemon Squeezy
// checkout links, portfolio credit) come from env so no code edit is needed to go live.

export const LOCALES = ["es", "en"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "es"

const WHATSAPP_PLACEHOLDER = "520000000000"

export const BRAND = {
  name: "Querencia",
  phonetic: "/keˈɾen.sja/",
  studio: "Kupuri Media",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || WHATSAPP_PLACEHOLDER,
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@kupurimedia.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://querencia.kupurimedia.com",
  credit: {
    name: process.env.NEXT_PUBLIC_CREDIT_NAME || "Kupuri Media Creative Director",
    role: process.env.NEXT_PUBLIC_CREDIT_ROLE || "Concept, Creative Strategy & Art Direction",
    url: process.env.NEXT_PUBLIC_CREDIT_URL || "",
  },
  monetization: {
    // Env-configured Stripe Payment Links or Lemon Squeezy URLs (guarded when unset)
    offlinePassUrl: process.env.NEXT_PUBLIC_PASS_CHECKOUT_URL || "",
    offlinePassPriceUsd: 12,
    offlinePassPriceMxn: 220,
    surpriseKitUrl: process.env.NEXT_PUBLIC_GIFT_CHECKOUT_URL || "",
    surpriseKitPriceUsd: 19,
    surpriseKitPriceMxn: 350,
  },
  colors: {
    ink: "#1d1d1f",
    canvas: "#ffffff",
    mist: "#f5f3ef",
    accent: "#b4471f",
    film: "#0b0a09",
  },
} as const

export const isWhatsAppPlaceholder = BRAND.whatsappNumber === WHATSAPP_PLACEHOLDER
export const isPassCheckoutConfigured = Boolean(BRAND.monetization.offlinePassUrl)
export const isGiftCheckoutConfigured = Boolean(BRAND.monetization.surpriseKitUrl)

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value)
}
