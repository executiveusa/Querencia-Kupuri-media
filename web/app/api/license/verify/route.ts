import { NextResponse } from "next/server"
import { z } from "zod"

import { verifyLicenseKey } from "@/lib/license"

const schema = z.object({
  key: z.string().trim().min(6).max(320),
})

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ valid: false, reason: "invalid_request" }, { status: 400 })
  }

  const result = await verifyLicenseKey(parsed.data.key)
  return NextResponse.json(result, {
    status: result.valid ? 200 : 401,
    headers: { "Access-Control-Allow-Origin": "*" },
  })
}
