const express = require("express");
const axios = require("axios");
const router = express.Router();

let cart = []; // resets when the server restarts

// Add product (price comes from DummyJSON, not from the browser)
router.post("/", async (req, res) => {
  const productId = Number(req.body?.productId);
  if (!Number.isInteger(productId) || productId < 1) {
    return res.status(400).json({ message: "Valid productId is required" });
  }

  try {
    const { data } = await axios.get(`https://dummyjson.com/products/${productId}`);
    const item = cart.find((i) => i.id === productId);

    if (item) {
      item.quantity += 1;
    } else {
      cart.push({
        id: data.id,
        title: data.title,
        price: data.price,
        thumbnail: data.thumbnail,
        quantity: 1,
      });
    }
    res.status(201).json(cart);
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 500;
    res.status(status).json({ message: "Could not add product" });
  }
});

router.get("/", (req, res) => res.json(cart));

router.get("/summary", (req, res) => {
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  res.json({
    totalProducts: cart.length,
    totalItems,
    totalPrice: Number(totalPrice.toFixed(2)),
  });
});

router.put("/:id", (req, res) => {
  const item = cart.find((i) => i.id === Number(req.params.id));
  const quantity = Number(req.body?.quantity);

  if (!item) return res.status(404).json({ message: "Item not in cart" });
  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Quantity must be 1 or more" });
  }

  item.quantity = quantity;
  res.json(cart);
});

router.delete("/:id", (req, res) => {
  cart = cart.filter((i) => i.id !== Number(req.params.id));
  res.json(cart);
});

router.delete("/", (req, res) => {
  cart = [];
  res.json(cart);
});

module.exports = router;
