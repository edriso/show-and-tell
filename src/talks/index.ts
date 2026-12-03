import { lazy } from 'react'
import type { Talk, TalkConfig } from './types'

// Every folder with a talk.ts is a talk, and its folder name is the URL slug.
const modules = import.meta.glob<{ default: TalkConfig }>('./*/talk.ts', { eager: true })

export const talks: Talk[] = Object.entries(modules)
  .map(
    ([
      path,
      {
        default: { deck, notes, ...talk },
      },
    ]) => ({
      ...talk,
      slug: path.split('/')[1],
      Deck: lazy(deck),
      Notes: notes && lazy(notes),
    }),
  )
  .sort((a, b) => b.date.localeCompare(a.date))

export const findTalk = (slug = '') => talks.find((talk) => talk.slug === slug)
