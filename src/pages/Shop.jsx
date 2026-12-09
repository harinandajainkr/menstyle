import { useEffect, useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS, getCategory } from '../data/products'
import { useRouter } from '../router'
import ProductCard from '../components/ProductCard'
import { SearchIcon } from '../components/Icons'

export default function Shop() {
  const { query } = useRouter()
  const [search, setSearch] = useState(query.q || '')
  const [category, setCategory] = useState(query.category || 'all')
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    setSearch(query.q || '')
    setCategory(query.category || 'all')
  }, [query.q, query.category])

  const activeCategory = category === 'all' ? null : getCategory(category)
  const heading = activeCategory ? activeCategory.name : 'The collection'

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    let list = PRODUCTS.slice()

    if (category !== 'all') {
      list = list.filter((product) => product.category === category)
    }

    if (term) {
      list = list.filter((product) => {
        const categoryName = getCategory(product.category)?.name || product.category
        return (
          product.name.toLowerCase().includes(term) ||
          categoryName.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term)
        )
      })
    }

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))

    return list
  }, [search, category, sort])

  const resetFilters = () => {
    setSearch('')
    setCategory('all')
    setSort('featured')
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <span className="eyebrow">Menswear — Autumn / Winter 2026</span>
          <h1 className="page-title">{heading}</h1>
          <p className="page-sub">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            {search.trim() ? ` matching “${search.trim()}”` : ''}
          </p>
        </div>
      </div>

      <div className="container shop-body">
        <div className="shop-toolbar">
          <div className="chips" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`chip ${category === 'all' ? 'active' : ''}`}
              onClick={() => setCategory('all')}
            >
              All
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`chip ${category === item.slug ? 'active' : ''}`}
                onClick={() => setCategory(item.slug)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="shop-tools">
            <label className="shop-search">
              <SearchIcon size={17} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products"
                aria-label="Search products"
              />
            </label>

            <label className="select-wrap">
              <span className="visually-hidden">Sort products</span>
              <select
                className="select"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </label>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <h2>Nothing found</h2>
            <p>
              We couldn&apos;t find anything for those filters. Try a different search
              or browse the full collection.
            </p>
            <button type="button" className="btn btn-dark" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="products-grid shop-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
