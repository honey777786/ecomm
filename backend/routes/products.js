// backend/routes/products.js (express router)
import express from 'express';
import Product from '../models/Product.js'; // or require depending on setup

const router = express.Router();

// GET all
router.get('/', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// GET by id
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
