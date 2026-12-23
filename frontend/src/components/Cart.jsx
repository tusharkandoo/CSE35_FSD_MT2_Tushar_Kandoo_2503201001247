import CartSummary from "./CartSummary";

function Cart({ cart, onUpdate, onRemove, onClear }) {
  if (cart.length === 0) return <p>Your cart is empty. Go to Home to add products.</p>;

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <div className="info">
            <h3>{item.title}</h3>
            <p>${item.price} each</p>
          </div>
          <div>
            <button
              onClick={() => onUpdate(item.id, item.quantity - 1)}
              disabled={item.quantity === 1}
            >
              -
            </button>
            <span className="qty">{item.quantity}</span>
            <button onClick={() => onUpdate(item.id, item.quantity + 1)}>+</button>
          </div>
          <strong>${(item.price * item.quantity).toFixed(2)}</strong>
          <button className="danger" onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      ))}
      <button className="danger" onClick={onClear}>Clear Cart</button>
      <CartSummary cart={cart} />
    </div>
  );
}

export default Cart;
