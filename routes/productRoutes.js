const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

/**
 * @route GET /products
 * @desc Get all products
 */
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @route GET /products/:id
 * @desc Get single product by ID
 */
router.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Invalid product ID" });
  }
});

module.exports = router;
