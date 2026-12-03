import { Suspense } from 'react'
import { useParams } from 'react-router'
import { findTalk } from '../talks'
import { NotFound } from './NotFound'

/** Loads a talk's slides or notes by its slug. Each talk is its own code-split chunk. */
export function TalkPage({ page }: { page: 'deck' | 'notes' }) {
  const talk = findTalk(useParams().slug)
  const Page = page === 'deck' ? talk?.Deck : talk?.Notes
  if (!talk || !Page) return <NotFound />

  return (
    <>
      <title>{page === 'deck' ? talk.title : `Notes · ${talk.title}`}</title>
      <Suspense fallback={<p className="page-loading">Loading…</p>}>
        <Page />
      </Suspense>
    </>
  )
}
