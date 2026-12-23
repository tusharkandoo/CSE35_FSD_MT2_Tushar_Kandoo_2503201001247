import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";

const API = "http://localhost:5000";

function App() {
  const [page, setPage] = useState("home"); // home, details or cart
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [error, setError] = useState("");

  // These cart endpoints all return the updated cart, so one function handles them
  async function cartRequest(path, method = "GET", body) {
    try {
      const res = await fetch(API + path, {
        method,
        headers: body ? { "Content-Type": "application/json" } : {},
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setCart(data);
      setError("");
    } catch (err) {
      setError("Cart action failed. Check that the backend is running.");
    }
  }

  useEffect(() => {
    cartRequest("/cart");
  }, []);

  const addToCart = (id) => cartRequest("/cart", "POST", { productId: id });
  const updateQuantity = (id, quantity) => cartRequest(`/cart/${id}`, "PUT", { quantity });
  const removeItem = (id) => cartRequest(`/cart/${id}`, "DELETE");
  const clearCart = () => cartRequest("/cart", "DELETE");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function handleSearch(text) {
    setSearch(text);
    setPage("home");
  }

  function viewDetails(id) {
    setSelectedId(id);
    setPage("details");
  }

  return (
    <>
      <Navbar
        cartCount={cartCount}
        search={search}
        onSearch={handleSearch}
        onHome={() => handleSearch("")}
        onCart={() => setPage("cart")}
      />
      <main>
        {error && <p className="error">{error}</p>}
        {page === "home" && (
          <ProductList search={search} onAdd={addToCart} onView={viewDetails} />
        )}
        {page === "details" && (
          <ProductDetails id={selectedId} onAdd={addToCart} onBack={() => setPage("home")} />
        )}
        {page === "cart" && (
          <Cart cart={cart} onUpdate={updateQuantity} onRemove={removeItem} onClear={clearCart} />
        )}
      </main>
    </>
  );
}

export default App;
