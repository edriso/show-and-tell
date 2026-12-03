import type { ComponentType, LazyExoticComponent } from 'react'

type PageModule = { default: ComponentType }

/** What each talk folder exports from its `talk.ts`. */
export type TalkConfig = {
  title: string
  /** ISO date the talk was given, e.g. `2026-12-04`. */
  date: string
  /** Where it was given, e.g. `NoTambourine · Learn Friday`. */
  event: string
  /** One or two plain sentences shown on the home page. */
  summary: string
  duration: string
  /** The slides. Loaded only when someone opens the talk. */
  deck: () => Promise<PageModule>
  /** Presenter notes, if the talk has them. */
  notes?: () => Promise<PageModule>
  /** Files in `public/talks/<slug>/` to offer as downloads. */
  downloads?: { label: string; file: string }[]
}

export type Talk = Omit<TalkConfig, 'deck' | 'notes'> & {
  slug: string
  Deck: LazyExoticComponent<ComponentType>
  Notes?: LazyExoticComponent<ComponentType>
}
