import { Link } from '../router'
import { CATEGORIES } from '../data/products'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              MENSTYLE
            </Link>
            <p>
              Considered menswear for the modern man. Quality fabrics, honest
              construction and a quiet point of view — designed to be worn for years,
              not seasons.
            </p>
          </div>

          <div>
            <h4>Shop</h4>
            <ul className="footer-links">
              <li><Link to="/shop">All products</Link></li>
              {CATEGORIES.slice(0, 4).map((category) => (
                <li key={category.slug}>
                  <Link to={`/shop?category=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Collections</h4>
            <ul className="footer-links">
              {CATEGORIES.slice(4).map((category) => (
                <li key={category.slug}>
                  <Link to={`/shop?category=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              <li><Link to="/product/wool-overcoat">The winter edit</Link></li>
            </ul>
          </div>

          <div>
            <h4>Your bag</h4>
            <ul className="footer-links">
              <li><Link to="/cart">Shopping bag</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
              <li><Link to="/shop">Continue shopping</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MENSTYLE. All rights reserved.</span>
          <span>Designed in Copenhagen. Made to be worn.</span>
        </div>
      </div>
    </footer>
  )
}
