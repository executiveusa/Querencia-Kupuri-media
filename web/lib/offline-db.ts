// Lightweight IndexedDB + localStorage fallback for offline Passport persistence.
// Works on iOS Safari, Android Chrome, and desktop with zero external dependencies.

const DB_NAME = "querencia_offline_v1"
const STORE_NAME = "kv"
const PASSPORT_KEY = "passport_ids"
const FALLBACK_STORAGE_KEY = "querencia_passport_ids_v1"

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"))
      return
    }
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function loadPassportIds(): Promise<string[]> {
  try {
    const db = await openDb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly")
      const req = tx.objectStore(STORE_NAME).get(PASSPORT_KEY)
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : [])
      req.onerror = () => reject(req.error)
    })
  } catch {
    try {
      const raw = localStorage.getItem(FALLBACK_STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
}

export async function savePassportIds(ids: string[]): Promise<void> {
  try {
    localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // ignore quota errors
  }
  try {
    const db = await openDb()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite")
      tx.objectStore(STORE_NAME).put(ids, PASSPORT_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // fallback already saved in localStorage
  }
}
