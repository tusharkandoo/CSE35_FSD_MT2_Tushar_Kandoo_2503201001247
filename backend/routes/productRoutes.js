const express = require("express");
const axios = require("axios");
const router = express.Router();

const API = "https://dummyjson.com/products";

// All products (limit=0 means no limit)
router.get("/", async (req, res) => {
  try {
    const response = await axios.get(`${API}?limit=0`);
    res.json(response.data.products);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch products" });
  }
});

// Search must come before /:id, or "search" is treated as an id
router.get("/search", async (req, res) => {
  try {
    const response = await axios.get(`${API}/search`, {
      params: { q: req.query.q || "", limit: 0 },
    });
    res.json(response.data.products);
  } catch (error) {
    res.status(500).json({ message: "Search failed" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const response = await axios.get(`${API}/${encodeURIComponent(req.params.id)}`);
    res.json(response.data);
  } catch (error) {
    const status = error.response?.status === 404 ? 404 : 500;
    res.status(status).json({ message: "Could not fetch product" });
  }
});

module.exports = router;
