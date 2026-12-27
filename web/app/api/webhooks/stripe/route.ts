import { createHmac, timingSafeEqual } from "node:crypto"
import { NextResponse } from "next/server"

import { mintLicenseKey, type LicenseTier } from "@/lib/license"

// Zero-dependency Stripe webhook verification for `checkout.session.completed`.
// Mints a stateless QRN-... license key and forwards fulfillment to LEAD_WEBHOOK_URL (n8n/Make/Resend).
function verifyStripeSignature(rawBody: string, sigHeader: string, secret: string): boolean {
  const pairs = sigHeader.split(",").map((p) => p.split("="))
  const timestamp = pairs.find(([k]) => k === "t")?.[1]
  const v1 = pairs.find(([k]) => k === "v1")?.[1]
  if (!timestamp || !v1) return false

  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex")
  const a = Buffer.from(v1, "utf8")
  const b = Buffer.from(expected, "utf8")
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!webhookSecret) {
    return NextResponse.json({ ok: false, error: "stripe_webhook_not_configured" }, { status: 503 })
  }

  const sigHeader = request.headers.get("stripe-signature") || ""
  const rawBody = await request.text()
  if (!verifyStripeSignature(rawBody, sigHeader, webhookSecret)) {
    return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 400 })
  }

  let event: {
    type?: string
    data?: {
      object?: {
        id?: string
        customer_details?: { email?: string; name?: string }
        metadata?: { tier?: string }
        amount_total?: number
        currency?: string
      }
    }
  }
  try {
    event = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 })
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ ok: true, ignored: event.type })
  }

  const session = event.data?.object
  const email = session?.customer_details?.email || "customer@querencia.app"
  const rawTier = session?.metadata?.tier
  const tier: LicenseTier = rawTier === "gift" || rawTier === "creator" ? rawTier : "pass"

  const licenseKey = mintLicenseKey({
    tier,
    email,
    issuedAt: new Date().toISOString(),
  })

  // Forward key issuance to owner's fulfillment webhook (e.g., n8n / Make / Resend) when configured
  const fulfillUrl = process.env.FULFILLMENT_WEBHOOK_URL || process.env.LEAD_WEBHOOK_URL
  const fulfillSecret = process.env.FULFILLMENT_WEBHOOK_SECRET || process.env.LEAD_WEBHOOK_SECRET
  if (fulfillUrl && fulfillSecret) {
    await fetch(fulfillUrl, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${fulfillSecret}` },
      body: JSON.stringify({
        event: "querencia_license_issued",
        sessionId: session?.id,
        email,
        name: session?.customer_details?.name || "",
        tier,
        amountTotal: session?.amount_total,
        currency: session?.currency,
        licenseKey,
        issuedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(15_000),
    }).catch((err) => console.error("fulfillment webhook failed", err))
  }

  return NextResponse.json({ ok: true, tier, issued: true })
}
