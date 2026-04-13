import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // State for product, loading, and error
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch single product details from the API
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );
        setProduct(response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Render star rating from the product data
  const renderStars = (rate) => {
    const fullStars = Math.floor(rate);
    const hasHalf = rate - fullStars >= 0.5;
    let stars = '★'.repeat(fullStars);
    if (hasHalf) stars += '½';
    stars += '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0));
    return stars;
  };

  // Handle Add to Cart button click
  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="loading-container" id="detail-loading">
        <div className="spinner"></div>
        <p className="loading-text">Loading product details...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="error-container" id="detail-error">
        <div className="error-icon">⚠️</div>
        <p className="error-message">Failed to load product</p>
        <p className="error-detail">{error}</p>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/')}
          id="back-to-home-error"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // No product found
  if (!product) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h2 className="empty-title">Product Not Found</h2>
        <Link to="/" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-in">
      {/* Back navigation */}
      <button
        className="back-link"
        onClick={() => navigate(-1)}
        id="back-button"
      >
        ← Back to Products
      </button>

      {/* Product Detail Layout */}
      <div className="detail-container" id="product-detail">
        {/* Product Image */}
        <div className="detail-image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            id="detail-image"
          />
        </div>

        {/* Product Information */}
        <div className="detail-info">
          <span className="detail-category" id="detail-category">
            {product.category}
          </span>

          <h1 className="detail-title" id="detail-title">
            {product.title}
          </h1>

          {/* Rating */}
          {product.rating && (
            <div className="detail-rating" id="detail-rating">
              <span className="detail-stars">
                {renderStars(product.rating.rate)}
              </span>
              <span>
                {product.rating.rate} ({product.rating.count} reviews)
              </span>
            </div>
          )}

          <p className="detail-description" id="detail-description">
            {product.description}
          </p>

          <p className="detail-price" id="detail-price">
            ${product.price.toFixed(2)}
          </p>

          {/* Action Buttons */}
          <div className="detail-actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={handleAddToCart}
              id="detail-add-to-cart"
            >
              🛒 Add to Cart
            </button>
            <Link
              to="/cart"
              className="btn btn-outline btn-lg"
              id="detail-go-to-cart"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
