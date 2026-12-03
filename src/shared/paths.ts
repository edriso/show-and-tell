import { useParams } from 'react-router'

export const deckPath = (slug: string) => `/talks/${slug}/`
export const notesPath = (slug: string) => `/talks/${slug}/notes/`

/** URL of a file kept as-is in `public/talks/<slug>/`, such as a PDF or a demo page. */
export const filePath = (slug: string, file: string) =>
  `${import.meta.env.BASE_URL}talks/${slug}/${file}`

/** Links for the talk on the current route, so a talk never hardcodes its own slug. */
export function useTalkPaths() {
  const { slug = '' } = useParams()
  return {
    deck: deckPath(slug),
    notes: notesPath(slug),
    file: (name: string) => filePath(slug, name),
  }
}
