import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Home({ products, loading, onAddToCart, onBuyNow }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...new Set(products.map((product) => product.category).filter(Boolean))];

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }), [products, searchTerm, selectedCategory]);

  const featuredCategories = categories.filter((category) => category !== "All").slice(0, 5);

  return (
    <section className="home home-page">
      <div className="hero hero-modern">
        <div className="hero-copy">
          <p className="eyebrow">YOUR EVERYDAY, UPGRADED</p>
          <h2>Good finds.<br /><span>Great everyday living.</span></h2>
          <p className="hero-description">Discover thoughtful essentials across tech, fashion, home and more — all in one place.</p>
          <div className="hero-actions">
            <Link className="action-button hero-button" to="/products">Shop the collection <span aria-hidden="true">→</span></Link>
            <a className="hero-text-link" href="#featured-products">Explore highlights</a>
          </div>
          <div className="hero-trust-row">
            <span><strong>18+</strong> curated finds</span>
            <span className="trust-dot">•</span>
            <span>Simple, secure checkout</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Shop popular product categories">
          <div className="hero-art-glow" />
          <div className="hero-art-card hero-art-card-main">
            <span className="hero-art-label">THE EVERYDAY EDIT</span>
            <div className="hero-art-symbol" aria-hidden="true">✳</div>
            <strong>Find your<br />new favourite.</strong>
            <span className="hero-art-caption">Useful things. Better choices.</span>
          </div>
          <div className="hero-float hero-float-top"><span>✦</span> New discoveries</div>
          <div className="hero-float hero-float-bottom"><span>✓</span> Made for everyday</div>
        </div>
      </div>

      <section className="category-strip" aria-label="Shop by category">
        <div><p className="eyebrow">A LITTLE BIT OF EVERYTHING</p><h3>Shop by category</h3></div>
        <div className="category-chips">
          {featuredCategories.map((category, index) => (
            <button type="button" key={category} className="category-chip" onClick={() => { setSelectedCategory(category); document.getElementById("featured-products")?.scrollIntoView({ behavior: "smooth" }); }}>
              <span aria-hidden="true">{["✦", "◈", "⌂", "✿", "➜"][index % 5]}</span>{category}
            </button>
          ))}
        </div>
      </section>

      <section id="featured-products" className="featured-section">
        <div className="section-intro">
          <div><p className="eyebrow">THE GOOD STUFF</p><h3>Find something you'll love</h3><p>Everyday essentials, picked for you.</p></div>
          <Link to="/products" className="view-all-link">View all products <span aria-hidden="true">→</span></Link>
        </div>
        <section className="toolbar" aria-label="Product search and filters">
          <label className="search-field"><span>Search products</span><input type="search" placeholder="Try headphones, shoes..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></label>
          <label className="category-field"><span>Category</span><select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
          <button type="button" className="reset-button" onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>Reset filters</button>
        </section>
        <div className="results-row"><h3>{selectedCategory === "All" ? "Popular picks" : selectedCategory}</h3><span>{loading ? "Loading products..." : `${filteredProducts.length} products found`}</span></div>
        {loading && products.length === 0 ? <p className="loading-message">Loading products...</p> : filteredProducts.length > 0 ? (
          <div className="product-list">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onBuyNow={onBuyNow} />)}</div>
        ) : <div className="empty-state"><span>⌕</span><h3>No products found</h3><p>Try another search term or choose a different category.</p></div>}
      </section>
      <section className="home-promise">
        <div><span aria-hidden="true">✦</span><strong>Everyday essentials</strong><p>Useful picks for your daily routine.</p></div>
        <div><span aria-hidden="true">♡</span><strong>Easy to explore</strong><p>Find what you need without the fuss.</p></div>
        <div><span aria-hidden="true">↗</span><strong>Quick checkout</strong><p>Your next favourite is just a few clicks away.</p></div>
      </section>
    </section>
  );
}
export default Home;
