import { useEffect, useRef, useState } from 'react'
import { Link } from '../router'
import { useCart } from '../context/CartContext'
import { getCategory } from '../data/products'
import { formatPrice } from '../utils/format'
import ProductImage from './ProductImage'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)
  const category = getCategory(product.category)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleAdd = () => {
    addItem(product.id, 1)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="product-card">
      <div className="product-media-wrap">
        <Link to={`/product/${product.id}`} className="product-media" aria-label={product.name}>
          <ProductImage src={product.image} alt={product.name} />
        </Link>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          type="button"
          className={`quick-add ${added ? 'added' : ''}`}
          onClick={handleAdd}
        >
          {added ? 'Added to bag' : 'Add to bag'}
        </button>
      </div>

      <div className="product-info">
        <div>
          <Link to={`/product/${product.id}`} className="product-name">
            {product.name}
          </Link>
          <p className="product-cat">{category?.name || product.category}</p>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
    </article>
  )
}
