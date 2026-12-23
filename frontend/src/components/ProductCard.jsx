function ProductCard({ product, onAdd, onView }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>
      <p>Rating: {product.rating} / 5</p>
      <button onClick={() => onAdd(product.id)}>Add to Cart</button>
      <button className="secondary" onClick={() => onView(product.id)}>
        View Details
      </button>
    </div>
  );
}

export default ProductCard;
