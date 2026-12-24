// The layered scroll journey: one continuous editorial traversal across secret Mexico.
// Every plate is clearly labeled as bespoke editorial artwork (never a documentary venue photo).

import type { Dictionary } from "@/content/i18n"

export const SCENE_IDS = ["cdmx", "tepoztlan", "aguas", "valle", "pacifico", "querencia"] as const
export type SceneId = (typeof SCENE_IDS)[number]

export interface ScrollScene {
  id: SceneId
  index: number
  label: string
  image: string
  /** CSS object-position focal point for portrait mobile viewports */
  mobileFocal: string
  accent: string
  eyebrow: string
  title: string
  body: string
  tags?: string[]
  isEntrance?: boolean
  isClosing?: boolean
  cta?: {
    primary: { label: string; href: string }
    secondary?: { label: string; href: string }
  }
}

export interface ScrollJourneyData {
  hint: string
  label: string
  artCredit: string
  scenes: ScrollScene[]
}

const SCENE_META: Record<SceneId, { image: string; mobileFocal: string; accent: string }> = {
  cdmx: {
    image: "/media/scenes/cdmx.jpg",
    mobileFocal: "66% 42%",
    accent: "#e89872",
  },
  tepoztlan: {
    image: "/media/scenes/tepoztlan.jpg",
    mobileFocal: "62% 38%",
    accent: "#b7c98e",
  },
  aguas: {
    image: "/media/scenes/aguas.jpg",
    mobileFocal: "64% 55%",
    accent: "#7fd4c4",
  },
  valle: {
    image: "/media/scenes/valle.jpg",
    mobileFocal: "64% 40%",
    accent: "#f0c286",
  },
  pacifico: {
    image: "/media/scenes/pacifico.jpg",
    mobileFocal: "65% 50%",
    accent: "#f0ad7e",
  },
  querencia: {
    image: "/media/scenes/querencia.jpg",
    mobileFocal: "60% 45%",
    accent: "#e89872",
  },
}

export function buildJourneyData(dict: Dictionary): ScrollJourneyData {
  return {
    hint: dict.journey.hint,
    label: dict.journey.label,
    artCredit: dict.journey.artCredit,
    scenes: SCENE_IDS.map((id, index) => {
      const copy = dict.journey.scenes[id]
      const meta = SCENE_META[id]
      return {
        id,
        index,
        ...meta,
        ...copy,
        isEntrance: index === 0,
        isClosing: index === SCENE_IDS.length - 1,
        ...(index === 0
          ? {
              cta: {
                primary: { label: dict.journey.exploreAtlas, href: "#atlas" },
                secondary: { label: dict.journey.giftAction, href: `/${dict.locale}/regalo` },
              },
            }
          : {}),
        ...(index === SCENE_IDS.length - 1
          ? {
              cta: {
                primary: { label: dict.journey.exploreAtlas, href: "#atlas" },
                secondary: { label: dict.journey.cta, href: "#armar" },
              },
            }
          : {}),
      }
    }),
  }
}
