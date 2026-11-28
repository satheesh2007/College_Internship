import { useEffect, useState } from 'react'
import './App.css'

const PRODUCTS_URL = 'https://fakestoreapi.com/products'

function formatCategory(category) {
  return category.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })
        if (!response.ok) throw new Error('Could not load products. Please try again.')
        const data = await response.json()
        if (!Array.isArray(data)) throw new Error('The product service returned unexpected data.')
        setProducts(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not load products. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [retry])

  const categories = [...new Set(products.map((product) => product.category))]
  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="storefront">
      <header className="site-header">
        <nav className="nav-bar" aria-label="Main navigation">
          <a className="brand-mark" href="#home" aria-label="Blue Market home">B<span>.</span></a>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="mailto:hello@bluemarket.example">Contact</a>
          </div>
          <button className="cart-button" type="button" aria-label={`Shopping bag, ${cartCount} items`}>
            Bag <span>{cartCount}</span>
          </button>
        </nav>
      </header>

      <main id="home" className="catalog">
        <section className="catalog-heading" id="products">
          <p className="eyebrow">A little something for every day</p>
          <h1>Products</h1>
          <p className="catalog-intro">Good finds, picked for you.</p>
        </section>

        <section className="catalog-tools" aria-label="Filter products">
          <label className="search-field">
            <span className="visually-hidden">Search products</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
            />
          </label>
          <label className="category-field">
            <span className="visually-hidden">Choose a category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>{formatCategory(item)}</option>
              ))}
            </select>
          </label>
        </section>

        {loading && (
          <div className="product-grid" aria-label="Loading products" aria-busy="true">
            {Array.from({ length: 6 }, (_, index) => (
              <div className="product-skeleton" key={index} />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="catalog-message" role="alert">
            <h2>Products are taking a break</h2>
            <p>{error} Check your connection and try again.</p>
            <button type="button" className="primary-button" onClick={() => setRetry((value) => value + 1)}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <section className="product-grid" aria-label="Products">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.title} loading="lazy" />
                </div>
                <div className="product-copy">
                  <p className="product-category">{formatCategory(product.category)}</p>
                  <h2>{product.title}</h2>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button type="button" className="details-button" onClick={() => setSelectedProduct(product)}>
                      View details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="catalog-message">
            <h2>No matches found</h2>
            <p>Try a different search or category.</p>
          </div>
        )}

        <footer className="site-footer" id="about">
          <span>Blue Market</span>
          <span>Everyday pieces. Better finds.</span>
        </footer>
      </main>

      {selectedProduct && (
        <div className="dialog-backdrop" onClick={() => setSelectedProduct(null)}>
          <section
            className="product-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="dialog-close" type="button" aria-label="Close details" onClick={() => setSelectedProduct(null)}>
              ×
            </button>
            <div className="dialog-image-wrap">
              <img src={selectedProduct.image} alt={selectedProduct.title} />
            </div>
            <div className="dialog-copy">
              <p className="product-category">{formatCategory(selectedProduct.category)}</p>
              <h2 id="dialog-title">{selectedProduct.title}</h2>
              <p className="dialog-description">{selectedProduct.description}</p>
              <p className="dialog-rating">Rated {selectedProduct.rating.rate} out of 5 · {selectedProduct.rating.count} reviews</p>
              <div className="dialog-footer">
                <span className="product-price">${selectedProduct.price.toFixed(2)}</span>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    setCartCount((value) => value + 1)
                    setSelectedProduct(null)
                  }}
                >
                  Add to bag
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
