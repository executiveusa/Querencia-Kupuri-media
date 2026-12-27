"use client"

import { useEffect, useState } from "react"

import type { Locale } from "@/brand.config"

const STORAGE_KEY = "querencia_pass_key_v1"

export function PassUnlockBar({ locale }: { locale: Locale }) {
  const [key, setKey] = useState("")
  const [status, setStatus] = useState<"idle" | "checking" | "unlocked" | "invalid">("idle")
  const [tier, setTier] = useState<string>("")

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        setKey(saved)
        setStatus("unlocked")
        setTier("pass")
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  async function onVerify(e: React.FormEvent) {
    e.preventDefault()
    if (!key.trim()) return
    setStatus("checking")
    try {
      const res = await fetch("/api/license/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: key.trim() }),
      })
      const data = (await res.json()) as { valid?: boolean; tier?: string }
      if (res.ok && data.valid) {
        try {
          localStorage.setItem(STORAGE_KEY, key.trim())
        } catch {
          // ignore
        }
        setTier(data.tier || "pass")
        setStatus("unlocked")
      } else {
        setStatus("invalid")
      }
    } catch {
      setStatus("invalid")
    }
  }

  return (
    <div className="unlock-bar">
      {status === "unlocked" ? (
        <div className="unlock-bar__active" role="status">
          <strong>
            {locale === "es"
              ? `Querencia Pass activo (${tier.toUpperCase()}) · Guardado offline`
              : `Querencia Pass active (${tier.toUpperCase()}) · Saved offline`}
          </strong>
          <button
            type="button"
            className="btn btn--small btn--glass"
            onClick={() => {
              localStorage.removeItem(STORAGE_KEY)
              setKey("")
              setStatus("idle")
            }}
          >
            {locale === "es" ? "Cambiar clave" : "Change key"}
          </button>
        </div>
      ) : (
        <form onSubmit={onVerify} className="unlock-bar__form">
          <label className="unlock-bar__label" htmlFor="qrn-key-input">
            {locale === "es" ? "¿Ya tienes tu clave Querencia Pass?" : "Already have a Querencia Pass key?"}
          </label>
          <div className="unlock-bar__row">
            <input
              id="qrn-key-input"
              type="text"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="QRN-PASS-..."
              className="unlock-bar__input"
              autoComplete="off"
            />
            <button type="submit" className="btn btn--solid btn--small" disabled={status === "checking"}>
              {status === "checking"
                ? locale === "es"
                  ? "Verificando…"
                  : "Verifying…"
                : locale === "es"
                  ? "Activar clave"
                  : "Activate key"}
            </button>
          </div>
          {status === "invalid" && (
            <p className="small warn" role="alert">
              {locale === "es"
                ? "Clave no válida. Revisa tu correo de compra o usa tu clave QRN."
                : "Invalid key. Check your purchase email or QRN license key."}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
