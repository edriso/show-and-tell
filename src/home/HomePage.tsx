import { Link } from 'react-router'
import { deckPath, filePath, notesPath } from '../shared/paths'
import { talks } from '../talks'
import '../styles/site.css'

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

export function HomePage() {
  return (
    <div className="site">
      <main className="site-main">
        <title>Show and tell</title>
        <header className="site-header">
          <h1>Show and tell</h1>
          <p>Talks I’ve given, with the slides, presenter notes and demos.</p>
        </header>

        <ol className="talk-list" reversed>
          {talks.map((talk) => (
            <li key={talk.slug} className="talk">
              <p className="talk-meta">
                <time dateTime={talk.date}>{formatDate(talk.date)}</time> · {talk.event} ·{' '}
                {talk.duration}
              </p>
              <h2>
                <Link to={deckPath(talk.slug)}>{talk.title}</Link>
              </h2>
              <p>{talk.summary}</p>
              <ul className="talk-links" aria-label={`${talk.title} files`}>
                <li>
                  <Link to={deckPath(talk.slug)}>Slides</Link>
                </li>
                {talk.Notes && (
                  <li>
                    <Link to={notesPath(talk.slug)}>Notes</Link>
                  </li>
                )}
                {talk.downloads?.map((download) => (
                  <li key={download.file}>
                    <a href={filePath(talk.slug, download.file)}>{download.label}</a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </main>
    </div>
  )
}
