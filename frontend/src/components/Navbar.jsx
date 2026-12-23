import { useState, useEffect } from "react";

function Navbar({ cartCount, search, onSearch, onHome, onCart }) {
  const [text, setText] = useState(search);

  // keep the box in sync (e.g. clear it when Home is clicked)
  useEffect(() => {
    setText(search);
  }, [search]);

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(text.trim());
  }

  return (
    <nav>
      <h2 onClick={onHome}>SimpleCart</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search products"
        />
        <button type="submit">Search</button>
      </form>
      <div>
        <button onClick={onHome}>Home</button>
        <button onClick={onCart}>Cart ({cartCount})</button>
      </div>
    </nav>
  );
}

export default Navbar;
