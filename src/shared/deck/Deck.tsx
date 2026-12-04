import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react'
import { Link } from 'react-router'
import { SlideIndex } from './context'
import type { SlideProps } from './Slide'
import './deck.css'

type DeckProps = {
  /** `<Slide>` elements, in order. */
  children: ReactNode
  /** The talk's root class. Its stylesheet styles everything under it. */
  className: string
  notesHref?: string
  width?: number
  height?: number
}

const slideFromHash = () => Math.max(0, Number(window.location.hash.slice(1)) - 1 || 0)

/**
 * Shows one slide at a time, scaled to fit the window, with arrow-key and toolbar navigation.
 * The URL hash holds the slide number (`#3`), so a reload stays on the same slide.
 * Printing lays out every slide, one per page.
 */
export function Deck({ children, className, notesHref, width = 1280, height = 720 }: DeckProps) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<SlideProps>[]
  const last = slides.length - 1
  const firstBackup = slides.findIndex((slide) => slide.props.backup)
  const talkLast = firstBackup === -1 ? last : firstBackup - 1
  const [current, setCurrent] = useState(() => Math.min(slideFromHash(), last))
  const [scale, setScale] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  // Site links and full screen show on the opening and closing slides only, so the talk itself
  // stays uncluttered. Elsewhere they appear when the toolbar is hovered or focused.
  const showExtras = current === 0 || current === talkLast || current === last
  const slidesRef = useRef<HTMLDivElement>(null)
  const toolbarRef = useRef<HTMLElement>(null)
  const previousRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const positionRef = useRef<HTMLOutputElement>(null)

  const show = useCallback(
    (index: number) => {
      const target = Math.max(0, Math.min(index, last))
      if (target === current) return
      // Keep focus on the toolbar instead of losing it inside a slide that is about to hide.
      if (slidesRef.current?.children[current]?.contains(document.activeElement)) {
        ;(target > current ? nextRef : previousRef).current?.focus()
      }
      setCurrent(target)
    },
    [current, last],
  )

  useEffect(() => {
    history.replaceState(history.state, '', `#${current + 1}`)
    slidesRef.current?.querySelectorAll<HTMLVideoElement>('[hidden] video').forEach((video) => {
      video.pause()
    })
    const focused = document.activeElement
    if (
      (focused === previousRef.current && current === 0) ||
      (focused === nextRef.current && current === last)
    ) {
      positionRef.current?.focus()
    }
  }, [current, last])

  useLayoutEffect(() => {
    const fit = () => {
      const toolbar = toolbarRef.current?.offsetHeight ?? 0
      setScale(Math.min(innerWidth / width, (innerHeight - toolbar) / height))
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [width, height])

  const toggleFullscreen = useCallback(() => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen()
    request.catch(() => undefined)
  }, [])

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if ((event.target as Element).closest?.('video, a, input, textarea, select')) return
      const moves: Record<string, number> = {
        ArrowRight: current + 1,
        PageDown: current + 1,
        ArrowLeft: current - 1,
        PageUp: current - 1,
        Home: 0,
        End: talkLast,
      }
      if (event.key in moves) {
        event.preventDefault()
        show(moves[event.key])
      } else if (event.key.toLowerCase() === 'f' && document.fullscreenEnabled) {
        toggleFullscreen()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [current, last, talkLast, show, toggleFullscreen])

  // A link such as `#16` on a slide jumps straight to that slide.
  useEffect(() => {
    const onHash = () => setCurrent(Math.min(slideFromHash(), last))
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [last])

  return (
    <div className={`deck-stage ${className}`}>
      <div
        className="deck-slides"
        ref={slidesRef}
        style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {slides.map((slide, index) => (
          <div className="deck-slot" key={slide.key} hidden={index !== current}>
            <SlideIndex value={index}>{slide}</SlideIndex>
          </div>
        ))}
      </div>
      <nav
        className="deck-toolbar"
        aria-label="Slide controls"
        ref={toolbarRef}
        data-extras={showExtras ? 'shown' : 'quiet'}
      >
        <Link className="deck-link deck-extra" to="/">
          All talks
        </Link>
        <div className="deck-controls">
          <button
            type="button"
            ref={previousRef}
            onClick={() => show(current - 1)}
            disabled={current === 0}
            aria-keyshortcuts="ArrowLeft"
          >
            Previous
          </button>
          <output ref={positionRef} tabIndex={-1} aria-live="polite">
            {current <= talkLast ? `${current + 1} / ${talkLast + 1}` : current + 1} ·{' '}
            {slides[current]?.props.topic}
          </output>
          <button
            type="button"
            ref={nextRef}
            onClick={() => show(current + 1)}
            disabled={current === last}
            aria-keyshortcuts="ArrowRight"
          >
            Next
          </button>
        </div>
        <div className="deck-end">
          {document.fullscreenEnabled && (
            <button
              type="button"
              className="deck-extra"
              onClick={toggleFullscreen}
              aria-keyshortcuts="F"
            >
              {isFullscreen ? 'Exit full screen' : 'Full screen'}
            </button>
          )}
          {notesHref && (
            <Link className="deck-link deck-extra" to={notesHref}>
              Notes
            </Link>
          )}
        </div>
      </nav>
    </div>
  )
}
