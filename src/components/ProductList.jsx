import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';

function ProductList() {
  // State for products, loading, and error
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { categoryName } = useParams();
  const { addToCart, favorites, toggleFavorite } = useCart();

  // Fetch products from the Fake Store API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        let url = 'https://fakestoreapi.com/products';
        if (categoryName) {
          url = `https://fakestoreapi.com/products/category/${categoryName}`;
        }
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName]);

  // Show loading spinner while fetching
  if (loading) {
    return (
      <div className="loading-container" id="loading-state">
        <div className="spinner"></div>
        <p className="loading-text">Loading amazing products...</p>
      </div>
    );
  }

  // Show error message if fetching fails
  if (error) {
    return (
      <div className="error-container" id="error-state">
        <div className="error-icon">⚠️</div>
        <p className="error-message">Oops! Something went wrong</p>
        <p className="error-detail">{error}</p>
        <button
          className="btn btn-primary"
          onClick={() => window.location.reload()}
          id="retry-button"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in">
      {/* Page Header */}
      <h1 className="page-title" id="page-title">
        {categoryName ? <span style={{textTransform: 'capitalize'}}>{categoryName}</span> : 'Discover Products'}
      </h1>
      <p className="page-subtitle">
        Explore our curated collection of {products.length} premium products
      </p>

      {/* Product Grid */}
      <div className="product-grid" id="product-grid">
        {products.map((product, index) => (
          <div
            className={`product-card animate-in stagger-${(index % 4) + 1}`}
            key={product.id}
            id={`product-card-${product.id}`}
          >
            {/* Product Image */}
            <div className="product-card-image">
              <img
                src={product.image}
                alt={product.title}
                loading="lazy"
              />
              <button 
                className={`favorite-btn ${favorites.some(f => f.id === product.id) ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  toggleFavorite(product);
                }}
              >
                {favorites.some(f => f.id === product.id) ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Product Info */}
            <div className="product-card-body">
              <p className="product-card-category">{product.category}</p>
              <h2 className="product-card-title">{product.title}</h2>
            </div>

            {/* Product Footer with Price & Actions */}
            <div className="product-card-footer">
              <span className="product-price">${product.price.toFixed(2)}</span>
              <div className="product-card-actions">
                <Link
                  to={`/product/${product.id}`}
                  className="btn btn-outline btn-sm"
                  id={`view-detail-${product.id}`}
                >
                  View
                </Link>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => addToCart(product)}
                  id={`add-to-cart-${product.id}`}
                >
                  + Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
