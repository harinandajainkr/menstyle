import { Link } from '../router'

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty-state not-found">
        <span className="eyebrow">404</span>
        <h2>Page not found</h2>
        <p>The page you&apos;re looking for doesn&apos;t exist — or has moved on.</p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-dark">
            Back to home
          </Link>
          <Link to="/shop" className="btn btn-outline">
            Shop the collection
          </Link>
        </div>
      </div>
    </div>
  )
}
