import { useCart } from "../context/CartContext";

export default function CartSidebar({ onClose }) {
  const {
    cartItems,
    itemCount,
    total,
    clearCart,
    removeFromCart,
    updateQuantity,
  } = useCart();

  return (
    <aside className="cart-sidebar">
      <div className="cart-header">
        <div>
          <p className="cart-title">Shopping Cart</p>
          <p className="cart-count">
            {itemCount} item{itemCount === 1 ? "" : "s"}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost cart-clear-btn"
          onClick={clearCart}
        >
          Clear
        </button>
        <button className="cart-close-btn" onClick={onClose}>
          ×
        </button>
      </div>

      {cartItems.length ? (
        <>
          <ul className="cart-items">
            {cartItems.map((item) => (
              <li className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-content">
                  <p className="cart-item-name">{item.name}</p>

                  <p className="cart-item-desc">
                    {item.description?.slice(0, 50) ||
                      "Premium quality product"}
                  </p>

                  <div className="cart-item-bottom">
                    <span className="cart-item-price">₹{item.price}</span>

                    <span className="cart-item-meta">Qty {item.quantity}</span>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <button
                    className="cart-action"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    −
                  </button>

                  <button
                    className="cart-action"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>

                  <button
                    className="cart-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <span>Total</span>
            <strong>₹{total.toFixed(2)}</strong>
          </div>
        </>
      ) : (
        <p className="cart-empty">Your cart is empty.</p>
      )}
    </aside>
  );
}
