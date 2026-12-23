import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

function ProductList({ search, onAdd, onView }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false; // ignore old responses if the search changes
    setLoading(true);
    setError("");

    const url = search
      ? `http://localhost:5000/products/search?q=${encodeURIComponent(search)}`
      : "http://localhost:5000/products";

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (!ignore) setProducts(data);
      })
      .catch(() => {
        if (!ignore) setError("Could not load products.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [search]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (products.length === 0) return <p>No products found for "{search}".</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView} />
      ))}
    </div>
  );
}

export default ProductList;
