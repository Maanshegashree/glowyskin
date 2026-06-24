import { useAppContext } from '../context/AppContext';

function CheckoutPage() {
  const { cart, cartTotal, user } = useAppContext();

  if (cart.length === 0) {
    return (
      <section className="page-card">
        <h2 className="section-title">Checkout</h2>
        <p style={{ color: '#475569' }}>Your cart is empty, add a few items before checking out.</p>
      </section>
    );
  }

  return (
    <section className="page-card">
      <p className="section-eyebrow">Checkout</p>
      <h2 className="section-title">Order details</h2>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Ready to complete your purchase{user ? `, ${user.name}` : ''}? Confirm your order and enjoy skin confidence.
      </p>
      <div className="product-card">
        <p className="product-meta">Items in cart: {cart.length}</p>
        <p className="product-meta">Total amount: ₹{cartTotal.toFixed(2)}</p>
      </div>
    </section>
  );
}

export default CheckoutPage;
