import { useAppContext } from '../context/AppContext';

function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, buy, user } = useAppContext();

  const handlePurchase = () => {
    if (!user) {
      window.alert('Please sign up before checkout.');
      return;
    }
    const order = buy();
    window.alert(`Order placed successfully! Total: ₹${order.total.toFixed(2)}`);
  };

  return (
    <section className="page-card">
      <p className="section-eyebrow">Your cart</p>
      <h2 className="section-title">Ready to checkout</h2>
      {cart.length === 0 ? (
        <p style={{ color: '#475569' }}>Your cart is empty. Add products from the shop to continue.</p>
      ) : (
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="product-card">
                <div className="cart-item-header">
                  <div>
                    <h3>{item.name}</h3>
                    <div className="product-tag">{item.category}</div>
                  </div>
                  <button className="remove-button" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
                <p>{item.description}</p>
                <div className="product-meta">
                  <span>Price: ₹{item.price}</span>
                  <span>
                    Quantity:
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                      className="quantity-input"
                    />
                  </span>
                </div>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <div className="product-card">
              <h3>Order summary</h3>
              <p className="product-meta">Total items: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
              <p className="product-meta">Total price: ₹{cartTotal.toFixed(2)}</p>
              <button className="cta-button" onClick={handlePurchase}>
                Complete purchase
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;
