import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Account() {
  const { orders, favorites, addToCart, toggleFavorite } = useCart();
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="animate-in">
      <h1 className="page-title">My Account</h1>
      <p className="page-subtitle">Manage your past orders and favorite items</p>

      <div className="account-tabs">
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          📦 Order History ({orders.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          ❤️ Favorites ({favorites.length})
        </button>
      </div>

      <div className="tab-content border-top pt-4">
        {activeTab === 'orders' && (
          <div className="orders-list">
            {orders.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📦</div>
                <h3 className="empty-title">No orders yet</h3>
                <Link to="/products" className="btn btn-primary mt-3">Start Shopping</Link>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div>
                      <strong>Order #{order.id.slice(-6)}</strong>
                      <span className="order-date">{order.date}</span>
                    </div>
                    <div className="order-total">${order.total.toFixed(2)}</div>
                  </div>
                  <div className="order-items-preview">
                    {order.items.map(item => (
                      <div key={item.id} className="order-item-mini">
                        <img src={item.image} alt={item.title} />
                        <span>{item.quantity}x</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="favorites-list">
            {favorites.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">❤️</div>
                <h3 className="empty-title">No favorites yet</h3>
                <Link to="/products" className="btn btn-primary mt-3">Discover Products</Link>
              </div>
            ) : (
              <div className="product-grid">
                {favorites.map((product) => (
                  <div className="product-card animate-in" key={product.id}>
                    <div className="product-card-image">
                      <img src={product.image} alt={product.title} />
                      <button 
                        className="favorite-btn active"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleFavorite(product);
                        }}
                      >
                        ❤️
                      </button>
                    </div>
                    <div className="product-card-body">
                      <p className="product-card-category">{product.category}</p>
                      <h2 className="product-card-title">{product.title}</h2>
                    </div>
                    <div className="product-card-footer">
                      <span className="product-price">${product.price.toFixed(2)}</span>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => addToCart(product)}
                      >
                        + Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Account;
