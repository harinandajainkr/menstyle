import { Link } from '../router'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductImage from '../components/ProductImage'
import QuantityStepper from '../components/QuantityStepper'
import { BagIcon, ShieldIcon, TrashIcon } from '../components/Icons'

export default function Cart() {
  const {
    detailedItems,
    subtotal,
    shipping,
    total,
    updateQuantity,
    removeItem,
    freeShippingRemaining,
    freeShippingThreshold,
  } = useCart()

  return (
    <>
      <div className="page-head">
        <div className="container">
          <span className="eyebrow">Your selection</span>
          <h1 className="page-title">Shopping bag</h1>
          <p className="page-sub">
            {detailedItems.length === 0
              ? 'Your bag is currently empty.'
              : `${detailedItems.length} ${detailedItems.length === 1 ? 'style' : 'styles'} in your bag.`}
          </p>
        </div>
      </div>

      <div className="container">
        {detailedItems.length === 0 ? (
          <div className="empty-state">
            <BagIcon size={34} />
            <h2>Your bag is empty</h2>
            <p>Discover the collection and add your first piece.</p>
            <Link to="/shop" className="btn btn-dark">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-main">
              <div className="cart-list">
                {detailedItems.map(({ product, quantity, lineTotal }) => (
                  <div className="cart-item" key={product.id}>
                    <Link to={`/product/${product.id}`} className="cart-thumb">
                      <ProductImage src={product.image} alt={product.name} />
                    </Link>

                    <div className="cart-item-body">
                      <div className="cart-item-top">
                        <div>
                          <Link to={`/product/${product.id}`} className="cart-item-name">
                            {product.name}
                          </Link>
                          <p className="cart-item-meta">{formatPrice(product.price)} each</p>
                        </div>
                        <span className="cart-line-total">{formatPrice(lineTotal)}</span>
                      </div>

                      <div className="cart-item-actions">
                        <QuantityStepper
                          value={quantity}
                          onChange={(next) => updateQuantity(product.id, next)}
                          compact
                          label={`Quantity for ${product.name}`}
                        />
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => removeItem(product.id)}
                        >
                          <TrashIcon size={14} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/shop" className="back-link">
                Continue shopping
              </Link>
            </div>

            <aside className="summary">
              <h2 className="summary-title">Order summary</h2>

              {freeShippingRemaining > 0 && (
                <div className="free-ship">
                  <p>
                    You&apos;re <strong>{formatPrice(freeShippingRemaining)}</strong> away from
                    free shipping.
                  </p>
                  <div className="progress">
                    <span
                      style={{
                        width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="summary-row">
                <span>Subtotal</span>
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

              <Link to="/checkout" className="btn btn-dark btn-block summary-cta">
                Proceed to checkout
              </Link>

              <p className="summary-note">
                <ShieldIcon size={15} />
                Demo checkout · No payment is processed
              </p>
            </aside>
          </div>
        )}
      </div>
    </>
  )
}
