import { useState, useEffect } from "react";

function ProductDetails({ id, onAdd, onBack }) {
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch(() => setError("Could not load this product."));
  }, [id]);

  return (
    <div>
      <button className="secondary" onClick={onBack}>Back</button>
      {error && <p className="error">{error}</p>}
      {!error && !product && <p>Loading...</p>}
      {product && (
        <div className="details">
          <img src={product.thumbnail} alt={product.title} />
          <div>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p className="price">${product.price}</p>
            <p>Rating: {product.rating} / 5</p>
            <button onClick={() => onAdd(product.id)}>Add to Cart</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
