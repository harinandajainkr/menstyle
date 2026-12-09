import { Link } from '../router'
import { CATEGORIES, PRODUCTS, countByCategory } from '../data/products'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import Newsletter from '../components/Newsletter'
import { ArrowRightIcon, ReturnIcon, ShieldIcon, TruckIcon } from '../components/Icons'

const heroImage =
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=80'
const editorialImage =
  'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80'

export default function Home() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 4)

  const scrollToCategories = () => {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Autumn / Winter 2026</span>
          <h1 className="hero-title">
            Considered
            <br />
            clothing for
            <br />
            <em>modern life.</em>
          </h1>
          <p className="hero-text">
            A focused collection of everyday essentials. Honest fabrics, precise fits
            and a monochrome palette that works as hard as you do.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-dark">
              Shop the collection <ArrowRightIcon size={15} />
            </Link>
            <button type="button" className="btn btn-outline" onClick={scrollToCategories}>
              Browse categories
            </button>
          </div>
          <div className="hero-meta">
            <span>Free shipping over $150</span>
            <span>30-day returns</span>
          </div>
        </div>

        <div className="hero-media">
          <ProductImage src={heroImage} alt="MENSTYLE autumn winter collection" />
          <span className="hero-media-label">The seasonal edit — 2026</span>
        </div>
      </section>

      <section className="benefits" aria-label="Why shop with MENSTYLE">
        <div className="container benefits-grid">
          <div className="benefit">
            <TruckIcon size={22} />
            <div>
              <strong>Complimentary delivery</strong>
              <span>Free shipping on every order over $150.</span>
            </div>
          </div>
          <div className="benefit">
            <ReturnIcon size={22} />
            <div>
              <strong>Easy returns</strong>
              <span>Thirty days to change your mind, no questions asked.</span>
            </div>
          </div>
          <div className="benefit">
            <ShieldIcon size={22} />
            <div>
              <strong>Made to last</strong>
              <span>Considered materials and construction in every piece.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Shop by category</span>
              <h2 className="section-title">The wardrobe, organised.</h2>
            </div>
            <Link to="/shop" className="text-link">
              View all products <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                className="category-card"
              >
                <ProductImage src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">{countByCategory(category.slug)} pieces</span>
                </div>
              </Link>
            ))}

            <Link to="/shop" className="category-card category-all">
              <span className="eyebrow eyebrow-light">The full range</span>
              <span className="category-all-bottom">
                <span className="category-name">Shop all</span>
                <ArrowRightIcon size={24} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">New arrivals</span>
              <h2 className="section-title">Pieces worth reaching for.</h2>
            </div>
            <Link to="/shop" className="text-link">
              Shop new in <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="products-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="editorial">
        <div className="editorial-media">
          <ProductImage src={editorialImage} alt="MENSTYLE ready-to-wear collection" />
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">The philosophy</span>
          <h2>Buy less.<br />Choose well.<br />Wear often.</h2>
          <p>
            Every piece in our collection is chosen for its fabric, fit and
            versatility. No logos shouting for attention, no trends to keep up
            with — just well-made clothing that earns its place in your wardrobe.
          </p>
          <Link to="/shop" className="btn btn-dark">
            Explore the collection <ArrowRightIcon size={15} />
          </Link>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
