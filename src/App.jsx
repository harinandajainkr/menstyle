import { RouterProvider, useRouter } from './router'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import NotFound from './pages/NotFound'

function Pages() {
  const { path } = useRouter()

  let page
  if (path === '/' || path === '') {
    page = <Home />
  } else if (path === '/shop') {
    page = <Shop />
  } else if (path.startsWith('/product/')) {
    page = <ProductDetail id={decodeURIComponent(path.slice('/product/'.length))} />
  } else if (path === '/cart') {
    page = <Cart />
  } else if (path === '/checkout') {
    page = <Checkout />
  } else {
    page = <NotFound />
  }

  return (
    <div className="app-shell">
      <Header />
      <main>{page}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Pages />
      </CartProvider>
    </RouterProvider>
  )
}
