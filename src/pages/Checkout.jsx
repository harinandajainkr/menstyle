import { useState } from 'react'
import { Link } from '../router'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductImage from '../components/ProductImage'
import { BagIcon, CheckIcon, ShieldIcon } from '../components/Icons'

export default function Checkout() {
  const { detailedItems, subtotal, shipping, total, clearCart, itemCount } = useCart()
  const [placed, setPlaced] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    const order = {
      ref: `MS-${Math.floor(100000 + Math.random() * 900000)}`,
      firstName: String(data.get('firstName') || '').trim(),
      lastName: String(data.get('lastName') || '').trim(),
      email: String(data.get('email') || '').trim(),
      address: {
        line1: String(data.get('address') || '').trim(),
        line2: String(data.get('apartment') || '').trim(),
        city: String(data.get('city') || '').trim(),
        state: String(data.get('state') || '').trim(),
        zip: String(data.get('zip') || '').trim(),
        country: String(data.get('country') || '').trim(),
      },
      items: detailedItems.map(({ product, quantity, lineTotal }) => ({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
        lineTotal,
      })),
      subtotal,
      shipping,
      total,
    }

    setPlaced(order)
    clearCart()
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  if (placed) {
    return (
      <div className="container">
        <div className="confirmation">
          <div className="confirmation-icon">
            <CheckIcon size={30} />
          </div>
          <span className="eyebrow">Order confirmed</span>
          <h1>Thank you, {placed.firstName}.</h1>
          <p className="confirmation-text">
            Your order <strong>{placed.ref}</strong> has been placed. A summary is
            below — this is a demo store, so no payment has been taken.
          </p>

          <div className="order-box">
            <div className="order-box-head">
              <span>Order summary</span>
              <span>{placed.items.reduce((sum, item) => sum + item.quantity, 0)} items</span>
            </div>

            <div className="summary-items">
              {placed.items.map((item) => (
                <div className="summary-item" key={item.id}>
                  <div className="summary-item-thumb">
                    <ProductImage src={item.image} alt={item.name} />
                  </div>
                  <div>
                    <p className="summary-item-name">{item.name}</p>
                    <p className="summary-item-meta">Qty {item.quantity} · {formatPrice(item.price)}</p>
                  </div>
                  <span className="summary-item-price">{formatPrice(item.lineTotal)}</span>
                </div>
              ))}
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(placed.subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{placed.shipping === 0 ? 'Complimentary' : formatPrice(placed.shipping)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>{formatPrice(placed.total)}</span>
            </div>

            <div className="order-address">
              <p className="order-address-label">Delivering to</p>
              <p>
                {placed.firstName} {placed.lastName}
                <br />
                {placed.address.line1}
                {placed.address.line2 ? `, ${placed.address.line2}` : ''}
                <br />
                {placed.address.city}, {placed.address.state} {placed.address.zip}
                <br />
                {placed.address.country}
              </p>
              <p className="order-address-label" style={{ marginTop: 14 }}>Confirmation sent to</p>
              <p>{placed.email}</p>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link to="/shop" className="btn btn-dark">
              Continue shopping
            </Link>
            <Link to="/" className="btn btn-outline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <span className="eyebrow">Almost yours</span>
          <h1 className="page-title">Checkout</h1>
          <p className="page-sub">Complete your details to place the order.</p>
        </div>
      </div>

      <div className="container">
        {detailedItems.length === 0 ? (
          <div className="empty-state">
            <BagIcon size={34} />
            <h2>Your bag is empty</h2>
            <p>Add a few pieces to your bag before checking out.</p>
            <Link to="/shop" className="btn btn-dark">
              Shop the collection
            </Link>
          </div>
        ) : (
          <form className="checkout-grid" onSubmit={handleSubmit} noValidate={false}>
            <div className="checkout-main">
              <section className="form-section">
                <h3>Contact</h3>
                <div className="field-grid">
                  <div className="field full">
                    <label htmlFor="email">Email address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="input"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="phone">Phone number <span className="optional">(optional)</span></label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="input"
                      placeholder="For delivery updates"
                      autoComplete="tel"
                    />
                  </div>
                </div>
              </section>

              <section className="form-section">
                <h3>Shipping address</h3>
                <div className="field-grid">
                  <div className="field">
                    <label htmlFor="firstName">First name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      className="input"
                      autoComplete="given-name"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="lastName">Last name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      className="input"
                      autoComplete="family-name"
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="address">Street address</label>
                    <input
                      id="address"
                      name="address"
                      className="input"
                      autoComplete="address-line1"
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="apartment">Apartment, suite, etc. <span className="optional">(optional)</span></label>
                    <input
                      id="apartment"
                      name="apartment"
                      className="input"
                      autoComplete="address-line2"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      name="city"
                      className="input"
                      autoComplete="address-level2"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="state">State / region</label>
                    <input
                      id="state"
                      name="state"
                      className="input"
                      autoComplete="address-level1"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="zip">Postal code</label>
                    <input
                      id="zip"
                      name="zip"
                      className="input"
                      autoComplete="postal-code"
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="country">Country</label>
                    <select
                      id="country"
                      name="country"
                      className="input"
                      autoComplete="country-name"
                      defaultValue="United States"
                      required
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>Denmark</option>
                      <option>Netherlands</option>
                    </select>
                  </div>
                </div>
              </section>

              <section className="form-section">
                <h3>Delivery method</h3>
                <div className="delivery-option">
                  <div>
                    <p className="delivery-title">Standard delivery</p>
                    <p className="delivery-sub">3–5 business days · Tracked and insured</p>
                  </div>
                  <span className="delivery-price">
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                  </span>
                </div>
              </section>

              <Link to="/cart" className="back-link">
                Return to bag
              </Link>
            </div>

            <aside className="summary checkout-summary">
              <h2 className="summary-title">Order summary</h2>

              <div className="summary-items">
                {detailedItems.map(({ product, quantity, lineTotal }) => (
                  <div className="summary-item" key={product.id}>
                    <div className="summary-item-thumb">
                      <ProductImage src={product.image} alt={product.name} />
                    </div>
                    <div>
                      <p className="summary-item-name">{product.name}</p>
                      <p className="summary-item-meta">Qty {quantity}</p>
                    </div>
                    <span className="summary-item-price">{formatPrice(lineTotal)}</span>
                  </div>
                ))}
              </div>

              <div className="summary-row">
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <button type="submit" className="btn btn-dark btn-block summary-cta">
                Place order — {formatPrice(total)}
              </button>

              <p className="summary-note">
                <ShieldIcon size={15} />
                Demo checkout. No payment is processed.
              </p>
            </aside>
          </form>
        )}
      </div>
    </>
  )
}
