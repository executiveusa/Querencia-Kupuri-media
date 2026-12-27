// Stateless HMAC-SHA256 license key engine for Querencia Pass.
// Format: QRN-<TIER>-<BASE64URL_PAYLOAD>.<HEX_SIG_16>
// Requires zero database to verify offline or at the edge, and also supports Lemon Squeezy keys.

import { createHmac, timingSafeEqual } from "node:crypto"

export type LicenseTier = "pass" | "gift" | "creator"

export interface LicensePayload {
  tier: LicenseTier
  email: string
  issuedAt: string
}

export interface VerifyResult {
  valid: boolean
  tier?: LicenseTier
  email?: string
  provider?: "querencia-hmac" | "lemonsqueezy"
  reason?: string
}

function getSecret(): string {
  return process.env.QUERENCIA_LICENSE_SECRET || "querencia-dev-secret-change-in-prod"
}

export function mintLicenseKey(payload: LicensePayload, secret = getSecret()): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")
  const tierCode = payload.tier.toUpperCase()
  const body = `QRN-${tierCode}-${encoded}`
  const sig = createHmac("sha256", secret).update(body).digest("hex").slice(0, 16).toUpperCase()
  return `${body}.${sig}`
}

export function verifyHmacLicenseKey(key: string, secret = getSecret()): VerifyResult {
  const trimmed = key.trim()
  const dot = trimmed.lastIndexOf(".")
  if (!trimmed.startsWith("QRN-") || dot === -1) {
    return { valid: false, reason: "invalid_format" }
  }
  const body = trimmed.slice(0, dot)
  const providedSig = trimmed.slice(dot + 1).toUpperCase()
  const expectedSig = createHmac("sha256", secret).update(body).digest("hex").slice(0, 16).toUpperCase()

  const a = Buffer.from(providedSig, "utf8")
  const b = Buffer.from(expectedSig, "utf8")
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { valid: false, reason: "invalid_signature" }
  }

  const parts = body.split("-")
  if (parts.length < 3) return { valid: false, reason: "invalid_payload" }
  const encoded = parts.slice(2).join("-")
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as LicensePayload
    if (!parsed.tier || !parsed.email) return { valid: false, reason: "invalid_payload" }
    return { valid: true, tier: parsed.tier, email: parsed.email, provider: "querencia-hmac" }
  } catch {
    return { valid: false, reason: "corrupt_payload" }
  }
}

export async function verifyLicenseKey(key: string): Promise<VerifyResult> {
  if (!key || !key.trim()) return { valid: false, reason: "missing_key" }

  // 1. Fast stateless Querencia HMAC key
  if (key.trim().startsWith("QRN-")) {
    return verifyHmacLicenseKey(key)
  }

  // 2. Optional Lemon Squeezy License API validation
  if (process.env.LEMONSQUEEZY_API_KEY) {
    try {
      const res = await fetch("https://api.lemonsqueezy.com/v1/licenses/validate", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
        body: new URLSearchParams({ license_key: key.trim() }).toString(),
        signal: AbortSignal.timeout(10_000),
      })
      const data = (await res.json().catch(() => null)) as { valid?: boolean; meta?: { customer_email?: string } } | null
      if (data?.valid) {
        return {
          valid: true,
          tier: "pass",
          email: data.meta?.customer_email || "customer",
          provider: "lemonsqueezy",
        }
      }
      return { valid: false, reason: "lemonsqueezy_invalid" }
    } catch {
      return { valid: false, reason: "lemonsqueezy_unreachable" }
    }
  }

  return { valid: false, reason: "invalid_format" }
}
