import { useEffect, useRef, useState } from 'react'
import { Link, useRouter } from '../router'
import { useCart } from '../context/CartContext'
import { CATEGORIES } from '../data/products'
import {
  BagIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
} from './Icons'

export default function Header() {
  const { path, navigate } = useRouter()
  const { itemCount } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSearch, setMobileSearch] = useState('')
  const searchRef = useRef(null)

  const isShop = path === '/shop' || path.startsWith('/product/')

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => searchRef.current?.focus(), 60)
      return () => clearTimeout(timer)
    }
  }, [searchOpen])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [path])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const submitSearch = (event) => {
    event.preventDefault()
    const term = searchTerm.trim()
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop')
    setSearchTerm('')
    setSearchOpen(false)
  }

  const submitMobileSearch = (event) => {
    event.preventDefault()
    const term = mobileSearch.trim()
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop')
    setMobileSearch('')
    setMobileOpen(false)
  }

  const navLink = (to, label, active) => (
    <Link to={to} className={`nav-link ${active ? 'active' : ''}`}>
      {label}
    </Link>
  )

  return (
    <>
      <div className="announcement">
        Complimentary shipping on orders over $150 — easy 30-day returns
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <button
              type="button"
              className="icon-btn mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <MenuIcon size={22} />
            </button>
            <Link to="/" className="logo" aria-label="MENSTYLE home">
              MENSTYLE
            </Link>
          </div>

          <nav className="nav" aria-label="Main navigation">
            {navLink('/', 'Home', path === '/')}
            {navLink('/shop', 'Shop', isShop)}
            <div className="nav-dropdown">
              <button type="button" className="nav-link nav-dropdown-trigger" aria-haspopup="true">
                Categories
                <ChevronDownIcon size={12} />
              </button>
              <div className="dropdown-menu">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/shop?category=${category.slug}`}
                    className="dropdown-link"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn desktop-search"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              <SearchIcon size={20} />
            </button>

            <Link to="/cart" className="icon-btn cart-link" aria-label={`Shopping bag, ${itemCount} items`}>
              <BagIcon size={21} />
              {itemCount > 0 && (
                <span className="cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>
              )}
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <div className="container">
              <form className="search-form" onSubmit={submitSearch} role="search">
                <SearchIcon size={19} className="search-form-icon" />
                <input
                  ref={searchRef}
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="search-input"
                  placeholder="Search shirts, knitwear, footwear…"
                  aria-label="Search products"
                />
                <button
                  type="button"
                  className="search-cancel"
                  onClick={() => setSearchOpen(false)}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-head">
            <Link to="/" className="logo" onClick={() => setMobileOpen(false)}>
              MENSTYLE
            </Link>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <CloseIcon size={22} />
            </button>
          </div>

          <div className="mobile-menu-body">
            <form className="mobile-search" onSubmit={submitMobileSearch} role="search">
              <SearchIcon size={18} />
              <input
                type="search"
                value={mobileSearch}
                onChange={(event) => setMobileSearch(event.target.value)}
                placeholder="Search the collection"
                aria-label="Search products"
              />
            </form>

            <div className="mobile-nav">
              <Link to="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
              <Link to="/shop" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                Shop all
              </Link>
              <Link to="/cart" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                Shopping bag {itemCount > 0 ? `(${itemCount})` : ''}
              </Link>
            </div>

            <p className="mobile-menu-label">Categories</p>
            <div className="mobile-categories">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  to={`/shop?category=${category.slug}`}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
