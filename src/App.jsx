import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext.jsx';
import ProductList from './components/ProductList.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import Cart from './components/Cart.jsx';
import Checkout from './components/Checkout.jsx';
import Splash from './components/Splash.jsx';
import Account from './components/Account.jsx';

// Navbar component displayed on every page
function Navbar() {
  const { totalItems, toast } = useCart();

  return (
    <>
      <nav className="navbar" id="main-navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <NavLink to="/" className="navbar-logo" id="navbar-logo">
            ShopVibe
          </NavLink>

          {/* Navigation Links */}
          <div className="navbar-links">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              🛍️ All Products
            </NavLink>

            {/* Simple Dropdown wrapper */}
            <div className="nav-dropdown">
              <span className="navbar-link">📁 Categories ▾</span>
              <div className="nav-dropdown-content">
                <NavLink to="/category/electronics">Electronics</NavLink>
                <NavLink to="/category/jewelery">Jewelry</NavLink>
                <NavLink to="/category/men's clothing">Men's Apparel</NavLink>
                <NavLink to="/category/women's clothing">Women's Apparel</NavLink>
              </div>
            </div>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
              id="nav-cart"
            >
              🛒 Cart
              {totalItems > 0 && (
                <span className="cart-badge" id="cart-badge">
                  {totalItems}
                </span>
              )}
            </NavLink>

            <NavLink
              to="/account"
              className={({ isActive }) =>
                `navbar-link ${isActive ? 'active' : ''}`
              }
            >
              👤 Account
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="toast" id="toast-notification">
          <span className="toast-icon">✅</span>
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

// Main App component
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <main className="page-container">
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/category/:categoryName" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </main>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
