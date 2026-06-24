const express = require('express');
const router = express.Router();

const products = [
  {
    id: 'p1',
    name: 'Radiant Cleanser',
    category: 'Cleanser',
    description: 'Silky gel cleanser that melts away impurities and leaves skin luminous.',
    price: 499,
    skinTypes: ['dry', 'sensitive', 'combination']
  },
  {
    id: 'p2',
    name: 'Glow Boost Serum',
    category: 'Serum',
    description: 'Brightening serum with hyaluronic acid and vitamin C for a dewy glow.',
    price: 999,
    skinTypes: ['dry', 'normal', 'combination']
  },
  {
    id: 'p3',
    name: 'Skin Shield SPF 50',
    category: 'Sunscreen',
    description: 'Lightweight mineral sunscreen that protects and soothes sensitive skin.',
    price: 799,
    skinTypes: ['all']
  },
  {
    id: 'p4',
    name: 'Moonlight Repair Cream',
    category: 'Moisturizer',
    description: 'Restorative night cream that nourishes skin while you sleep.',
    price: 1199,
    skinTypes: ['dry', 'normal']
  }
];

router.get('/', (req, res) => {
  res.json(products);
});

router.get('/:id', (req, res) => {
  const product = products.find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
