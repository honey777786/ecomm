// backend/routes/orders.js
import express from 'express';
import Order from '../models/Order.js'; // adjust path
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { items, total } = req.body;
    // if you have auth, attach user: req.user.id
    const order = new Order({ items, total, status: 'Placed', createdAt: Date.now() });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
