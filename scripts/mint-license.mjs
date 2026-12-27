#!/usr/bin/env node
// Mint a stateless Querencia Pass license key (for VIPs, Gen Z creators, or manual Stripe orders).
// Usage:
//   QUERENCIA_LICENSE_SECRET="..." node scripts/mint-license.mjs --email=friend@example.com --tier=pass

import { createHmac } from "node:crypto"

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...rest] = a.replace(/^--/, "").split("=")
    return [k, rest.join("=")]
  }),
)

const email = args.email || "vip@kupurimedia.com"
const tier = ["pass", "gift", "creator"].includes(args.tier) ? args.tier : "pass"
const secret = process.env.QUERENCIA_LICENSE_SECRET || "querencia-dev-secret-change-in-prod"

const payload = { tier, email, issuedAt: new Date().toISOString() }
const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")
const body = `QRN-${tier.toUpperCase()}-${encoded}`
const sig = createHmac("sha256", secret).update(body).digest("hex").slice(0, 16).toUpperCase()
const key = `${body}.${sig}`

console.log(JSON.stringify({ email, tier, licenseKey: key }, null, 2))
