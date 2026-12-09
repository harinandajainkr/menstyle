import { useState } from 'react'
import { ArrowRightIcon } from './Icons'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <div>
          <span className="eyebrow eyebrow-light">The MENSTYLE list</span>
          <h2>New arrivals, private sales and notes on style.</h2>
        </div>
        <div>
          {subscribed ? (
            <p className="newsletter-success">
              You&apos;re on the list. Welcome to MENSTYLE.
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="newsletter-input"
                placeholder="Your email address"
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-light newsletter-btn">
                Subscribe <ArrowRightIcon size={15} />
              </button>
            </form>
          )}
          <p className="newsletter-note">
            No noise. Just the pieces worth knowing about. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
