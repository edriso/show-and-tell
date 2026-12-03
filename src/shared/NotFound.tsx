import { Link } from 'react-router'
import '../styles/site.css'

export function NotFound() {
  return (
    <div className="site">
      <main className="site-main">
        <title>Page not found · Show and tell</title>
        <h1>Page not found</h1>
        <p>That talk or page doesn’t exist.</p>
        <p>
          <Link to="/">See all talks</Link>
        </p>
      </main>
    </div>
  )
}
