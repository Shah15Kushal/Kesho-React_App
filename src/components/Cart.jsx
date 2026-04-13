import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart();

  // If cart is empty, show the empty state
  if (cartItems.length === 0) {
    return (
      <div className="empty-state" id="empty-cart">
        <div className="empty-icon">🛒</div>
        <h1 className="empty-title">Your cart is empty</h1>
        <p className="empty-subtitle">
          Looks like you haven't added anything yet. Start exploring!
        </p>
        <Link to="/" className="btn btn-primary btn-lg" id="start-shopping">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-in">
      {/* Page Header */}
      <h1 className="page-title" id="cart-title">Shopping Cart</h1>
      <p className="page-subtitle">
        You have {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
      </p>

      {/* Cart Layout: Items + Summary */}
      <div className="cart-layout">
        {/* Cart Items List */}
        <div className="cart-items" id="cart-items-list">
          {cartItems.map((item) => (
            <div
              className="cart-item"
              key={item.id}
              id={`cart-item-${item.id}`}
            >
              {/* Item Image */}
              <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
              </div>

              {/* Item Info */}
              <div className="cart-item-info">
                <h3 className="cart-item-title">{item.title}</h3>
                <p className="cart-item-price">
                  ${item.price.toFixed(2)} each
                </p>

                {/* Quantity Controls */}
                <div className="cart-item-controls">
                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      id={`decrease-${item.id}`}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span id={`quantity-${item.id}`}>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      id={`increase-${item.id}`}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(item.id)}
                    id={`remove-${item.id}`}
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Item Total */}
              <div className="cart-item-total" id={`item-total-${item.id}`}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="cart-summary" id="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Items ({totalItems})</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: 'var(--success)' }}>Free</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>${(totalPrice * 0.08).toFixed(2)}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>${(totalPrice * 1.08).toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className="btn btn-success btn-lg"
            style={{ width: '100%', marginTop: '1.5rem' }}
            id="proceed-checkout"
          >
            Proceed to Checkout →
          </Link>

          <Link
            to="/"
            className="btn btn-outline btn-lg"
            style={{ width: '100%', marginTop: '0.75rem' }}
            id="continue-shopping"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
