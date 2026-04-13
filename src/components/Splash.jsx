import { Link } from 'react-router-dom';

function Splash() {
  return (
    <div className="splash-container animate-in">
      <div className="splash-content">
        <h1 className="splash-title">
          Welcome to <span className="splash-brand">ShopVibe</span>
        </h1>
        <p className="splash-subtitle">
          Discover premium quality products spanning across electronics, jewelry, and modern apparel.
        </p>
        <div className="splash-actions">
          <Link to="/products" className="btn btn-primary btn-lg">
            Start Shopping →
          </Link>
        </div>
        
        <div className="splash-features">
          <div className="feature">
            <h3>⚡ Fast Delivery</h3>
            <p>Get your items within 48 hours.</p>
          </div>
          <div className="feature">
            <h3>💎 Premium Quality</h3>
            <p>Hand-picked, exclusively for you.</p>
          </div>
          <div className="feature">
            <h3>🔒 Secure Checkout</h3>
            <p>Your data is fully encrypted.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Splash;
