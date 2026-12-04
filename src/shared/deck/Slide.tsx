import { use, type ReactNode } from 'react'
import { SlideIndex } from './context'

export type SlideProps = {
  /** Short name shown in the toolbar, e.g. `Privacy`. */
  topic: string
  /** Extra classes from the talk's stylesheet, e.g. `dark`. */
  className?: string
  /** Id of the slide's heading, so screen readers can name the slide. */
  labelledBy?: string
  /** A slide kept after the talk for questions. End stops before the first one. */
  backup?: boolean
  children: ReactNode
}

/** One 16:9 slide. Its number comes from its place in the deck. */
export function Slide({ className, labelledBy, children }: SlideProps) {
  const number = String(use(SlideIndex) + 1).padStart(2, '0')
  return (
    <section
      className={className ? `deck-slide ${className}` : 'deck-slide'}
      data-number={number}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  )
}
