import { Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import RoutinePage from './pages/RoutinePage';
import SignupPage from './pages/SignupPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import { useAppContext } from './context/AppContext';

function App() {
  const { user, cartCount, signOut } = useAppContext();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-brand">
          <div className="brand">GLOwSKIN</div>
          <div className="brand-tagline">Professional skincare, simplified.</div>
        </div>

        <nav className="header-nav">
          <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Products
          </NavLink>
          <NavLink to="/routine" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Routine
          </NavLink>
          <NavLink to="/checkout" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Checkout
          </NavLink>
        </nav>

        <div className="header-actions">
          <NavLink to="/cart" className="nav-item nav-compact">
            Cart{cartCount > 0 ? ` (${cartCount})` : ''}
          </NavLink>
          {user ? (
            <button type="button" className="nav-button" onClick={signOut}>
              Sign out
            </button>
          ) : (
            <NavLink to="/signup" className="nav-item nav-compact signup-link">
              Sign up
            </NavLink>
          )}
        </div>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/routine" element={<RoutinePage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
