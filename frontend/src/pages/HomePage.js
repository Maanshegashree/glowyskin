import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/products')
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  return (
    <section>
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="section-eyebrow">Curated rituals</p>
          <h1>GlowSKIN brings premium skincare to modern routines.</h1>
          <p className="hero-subtitle">
            Discover clean formulas, expert routines and a refined shopping experience built for confident self-care.
          </p>
          <div className="hero-actions">
            <Link className="cta-button" to="/products">
              Explore products
            </Link>
            <Link className="secondary-button" to="/signup">
              Get started
            </Link>
          </div>
         
        </div>

        <div className="hero-visual">
          <div className="hero-banner">
            <div className="hero-card">
              <p className="eyebrow">Featured routine</p>
              <h3>Daily Glow Ritual</h3>
              <p>Hydrate, protect and restore with a simple 3-step routine.</p>
              <div className="hero-card-meta">
                <span>Clean ingredients</span>
                <span>Dermatologist curated</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-card showcase-card">
        <div className="showcase-header">
          <div>
            <p className="section-eyebrow">Top picks</p>
            <h2 className="section-title">Featured skincare essentials</h2>
          </div>
          <Link to="/products" className="secondary-button">
            View all products
          </Link>
        </div>
        <div className="grid-cards">
          {products.map((product) => (
            <article key={product.id} className="home-product-card">
              <div className="product-tag">{product.category}</div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-meta">
                <span>₹{product.price}</span>
                <span>{product.skinTypes.join(', ')}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="page-card page-overview">
        <div className="overview-grid">
          <div className="feature-box soft">
            <h3>Designed for daily use</h3>
            <p>Curated product sets with clean formulas for every skin type.</p>
          </div>
          <div className="feature-box soft">
            <h3>Simplified routine discovery</h3>
            <p>Find a routine that fits your rhythm and keeps your skin glowing.</p>
          </div>
          <div className="feature-box soft">
            <h3>Seamless checkout</h3>
            <p>INR pricing with fast cart flow and premium product guidance.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
