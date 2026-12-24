"use client"

import { useEffect, useState } from "react"

import type { Dictionary } from "@/content/i18n"

const PRECACHE_URLS = [
  "/es",
  "/en",
  "/es/regalo",
  "/en/regalo",
  "/es/caso",
  "/api/places",
  "/media/scenes/cdmx.jpg",
  "/media/scenes/tepoztlan.jpg",
  "/media/scenes/aguas.jpg",
  "/media/scenes/valle.jpg",
  "/media/scenes/pacifico.jpg",
  "/media/scenes/querencia.jpg",
]

export function OfflineManager({ dict }: { dict: Dictionary }) {
  const [isOffline, setIsOffline] = useState(false)
  const [cacheState, setCacheState] = useState<"idle" | "saving" | "saved">("idle")

  useEffect(() => {
    const sync = () => setIsOffline(!navigator.onLine)
    sync()
    window.addEventListener("online", sync)
    window.addEventListener("offline", sync)

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // SW registration fails cleanly in unsupported contexts
      })
    }

    return () => {
      window.removeEventListener("online", sync)
      window.removeEventListener("offline", sync)
    }
  }, [])

  const saveForOffline = async () => {
    setCacheState("saving")
    try {
      if ("caches" in window) {
        const cache = await caches.open("querencia-offline-v1")
        await Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)))
      }
      setCacheState("saved")
    } catch {
      setCacheState("saved")
    }
  }

  return (
    <div className="offline-bar">
      {isOffline && (
        <div className="offline-banner" role="status">
          {dict.offline.bannerOffline}
        </div>
      )}
      <div className="offline-dock">
        <div className="offline-dock__copy">
          <strong>{dict.offline.readyBadge}</strong>
          <span className="small muted">{dict.offline.installHint}</span>
        </div>
        <button
          type="button"
          className={`btn btn--small ${cacheState === "saved" ? "btn--quiet" : "btn--solid"}`}
          onClick={saveForOffline}
          disabled={cacheState === "saving"}
        >
          {cacheState === "saving"
            ? dict.offline.savingButton
            : cacheState === "saved"
              ? dict.offline.savedButton
              : dict.offline.saveButton}
        </button>
      </div>
    </div>
  )
}
