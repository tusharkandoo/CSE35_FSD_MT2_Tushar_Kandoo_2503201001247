const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
