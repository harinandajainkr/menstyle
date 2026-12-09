import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from '../router'
import { PRODUCTS, PRODUCT_MAP, getCategory } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import QuantityStepper from '../components/QuantityStepper'
import { ArrowLeftIcon, CheckIcon, ReturnIcon, TruckIcon } from '../components/Icons'
import NotFound from './NotFound'

export default function ProductDetail({ id }) {
  const product = PRODUCT_MAP[id]
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    setQuantity(1)
    setAdded(false)
    clearTimeout(timer.current)
  }, [id])

  useEffect(() => () => clearTimeout(timer.current), [])

  const related = useMemo(() => {
    if (!product) return []
    const sameCategory = PRODUCTS.filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    const fillers = PRODUCTS.filter(
      (item) => item.id !== product.id && !sameCategory.some((s) => s.id === item.id),
    )
    return [...sameCategory, ...fillers].slice(0, 4)
  }, [product])

  if (!product) return <NotFound />

  const category = getCategory(product.category)

  const handleAdd = () => {
    addItem(product.id, quantity)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1600)
  }

  return (
    <>
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`}>{category?.name}</Link>
          <span>/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="pdp">
          <div className="pdp-media">
            <ProductImage src={product.image} alt={product.name} />
            {product.tag && <span className="product-tag">{product.tag}</span>}
          </div>

          <div className="pdp-info">
            <div className="pdp-top">
              <span className="eyebrow">{category?.name}</span>
              <span className="pdp-ref">Ref. MS-{product.id.slice(0, 6).toUpperCase()}</span>
            </div>

            <h1 className="pdp-title">{product.name}</h1>
            <p className="pdp-price">{formatPrice(product.price)}</p>
            <p className="pdp-desc">{product.description}</p>

            <div className="pdp-buy">
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <button
                type="button"
                className={`btn btn-dark pdp-add ${added ? 'is-added' : ''}`}
                onClick={handleAdd}
              >
                {added ? (
                  <>
                    Added to bag <CheckIcon size={16} />
                  </>
                ) : (
                  'Add to bag'
                )}
              </button>
            </div>

            <div className="pdp-notes">
              <div className="pdp-note">
                <TruckIcon size={19} />
                <span>Free shipping over $150 · Dispatched within 24 hours</span>
              </div>
              <div className="pdp-note">
                <ReturnIcon size={19} />
                <span>30-day returns · Free exchanges on all orders</span>
              </div>
            </div>

            <div className="pdp-details-block">
              <h2>Details &amp; care</h2>
              <ul className="pdp-details">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>

            <Link to={`/shop?category=${product.category}`} className="back-link">
              <ArrowLeftIcon size={14} /> Back to {category?.name}
            </Link>
          </div>
        </div>
      </div>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Keep exploring</span>
              <h2 className="section-title">You may also like.</h2>
            </div>
            <Link to="/shop" className="text-link">
              View all products
            </Link>
          </div>
          <div className="products-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
