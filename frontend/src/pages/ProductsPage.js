import { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const { addToCart, user } = useAppContext();

  useEffect(() => {
    fetch('http://localhost:4000/api/products')
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setError('Unable to load products.'));
  }, []);

  return (
    <section>
      <div className="page-card">
        <p className="section-eyebrow">Shop essentials</p>
        <h2 className="section-title">Curated skincare products</h2>
        <p style={{ color: '#475569', marginBottom: '1.75rem', maxWidth: '42rem' }}>
          Browse modern formulations for every skin concern, from hydration to daily protection.
        </p>
        {error && <p>{error}</p>}
        <div className="grid-cards">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-card-body">
                <div className="product-tag">{product.category}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-meta">
                  <span>Price: ₹{product.price}</span>
                  <span>Skin types: {product.skinTypes.join(', ')}</span>
                </div>
                <button className="cta-button" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
                {!user && <p className="product-hint">Sign up to save your picks and checkout faster.</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;
