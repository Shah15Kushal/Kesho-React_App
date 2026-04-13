import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, totalItems, totalPrice, placeOrder } = useCart();

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    paymentMethod: '',
  });

  // Order placed state
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Form validation errors
  const [errors, setErrors] = useState({});

  // If cart is empty and order not placed, redirect to cart
  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="empty-state" id="checkout-empty">
        <div className="empty-icon">🛒</div>
        <h1 className="empty-title">Your cart is empty</h1>
        <p className="empty-subtitle">
          Add some products before checking out.
        </p>
        <Link to="/" className="btn btn-primary btn-lg" id="shop-now">
          Shop Now
        </Link>
      </div>
    );
  }

  // If order has been placed, show success
  if (orderPlaced) {
    return (
      <div className="success-container animate-in" id="order-success">
        <div className="success-icon">✓</div>
        <h1 className="success-title">Order Placed Successfully!</h1>
        <p className="success-subtitle">
          Thank you, <strong>{formData.name}</strong>! Your order has been
          confirmed. A confirmation email will be sent to{' '}
          <strong>{formData.email}</strong>.
        </p>
        <Link
          to="/"
          className="btn btn-primary btn-lg"
          id="back-to-home-success"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate the form
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = 'Please select a payment method';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Call placeOrder which pushes order context and clears cart
    placeOrder({ ...formData });
    setOrderPlaced(true);
  };

  return (
    <div className="animate-in">
      {/* Back link */}
      <button
        className="back-link"
        onClick={() => navigate(-1)}
        id="checkout-back"
      >
        ← Back to Cart
      </button>

      <h1 className="page-title" id="checkout-title">Checkout</h1>
      <p className="page-subtitle">Complete your order details below</p>

      <div className="checkout-layout">
        {/* Checkout Form */}
        <form
          className="checkout-form"
          onSubmit={handleSubmit}
          id="checkout-form"
          noValidate
        >
          <h2>Shipping Details</h2>

          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              style={errors.name ? { borderColor: 'var(--danger)' } : {}}
            />
            {errors.name && (
              <small style={{ color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                {errors.name}
              </small>
            )}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              style={errors.email ? { borderColor: 'var(--danger)' } : {}}
            />
            {errors.email && (
              <small style={{ color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                {errors.email}
              </small>
            )}
          </div>

          {/* Address Field */}
          <div className="form-group">
            <label htmlFor="address">Shipping Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="123 Main St, City, State, ZIP"
              value={formData.address}
              onChange={handleChange}
              style={errors.address ? { borderColor: 'var(--danger)' } : {}}
            />
            {errors.address && (
              <small style={{ color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                {errors.address}
              </small>
            )}
          </div>

          {/* Payment Method Field */}
          <div className="form-group">
            <label htmlFor="paymentMethod">Payment Method</label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              style={
                errors.paymentMethod ? { borderColor: 'var(--danger)' } : {}
              }
            >
              <option value="">Select Payment Method</option>
              <option value="credit-card">💳 Credit Card</option>
              <option value="debit-card">💳 Debit Card</option>
              <option value="paypal">🅿️ PayPal</option>
              <option value="upi">📱 UPI</option>
              <option value="cod">💵 Cash on Delivery</option>
            </select>
            {errors.paymentMethod && (
              <small style={{ color: 'var(--danger)', marginTop: '4px', display: 'block' }}>
                {errors.paymentMethod}
              </small>
            )}
          </div>

          {/* Place Order Button */}
          <button
            type="submit"
            className="btn btn-success btn-lg"
            style={{ width: '100%', marginTop: '0.5rem' }}
            id="place-order-btn"
          >
            🎉 Place Order — ${(totalPrice * 1.08).toFixed(2)}
          </button>
        </form>

        {/* Order Summary */}
        <div className="cart-summary" id="checkout-summary">
          <h2>Order Summary</h2>

          {/* Cart Items Preview */}
          {cartItems.map((item) => (
            <div
              className="summary-row"
              key={item.id}
              id={`checkout-item-${item.id}`}
            >
              <span>
                {item.title.length > 25
                  ? item.title.substring(0, 25) + '...'
                  : item.title}{' '}
                × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal ({totalItems} items)</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: 'var(--success)' }}>Free</span>
          </div>

          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${(totalPrice * 0.08).toFixed(2)}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>${(totalPrice * 1.08).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
