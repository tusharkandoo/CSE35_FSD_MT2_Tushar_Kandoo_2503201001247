import { useState, useEffect } from "react";

function CartSummary({ cart }) {
  const [summary, setSummary] = useState(null);

  // fetch again whenever the cart changes
  useEffect(() => {
    fetch("http://localhost:5000/cart/summary")
      .then((res) => res.json())
      .then((data) => setSummary(data))
      .catch(() => setSummary(null));
  }, [cart]);

  if (!summary) return null;

  return (
    <div className="summary">
      <h3>Cart Summary</h3>
      <p>Different products: {summary.totalProducts}</p>
      <p>Total quantity: {summary.totalItems}</p>
      <p className="price">Final amount: ${summary.totalPrice.toFixed(2)}</p>
    </div>
  );
}

export default CartSummary;
