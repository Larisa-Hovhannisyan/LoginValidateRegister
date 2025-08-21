const path = require('path');
const fs = require('fs');
const express = require('express');
const { requireAuth, requireRole } = require('../middleware/requireAuth');
const { validateProductCreate, validateProductUpdate } = require('../middleware/validate');
const router = express.Router();
const PRODUCTS_FILE = path.join(__dirname, '..', 'db', 'products.json');

function readProducts() {
  try { return JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf8')); }
  catch { return []; }
}
function writeProducts(list) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(list, null, 2), 'utf8');
}

router.use(requireAuth);

router.get('/products', (req, res) => {
  res.json(readProducts());
});

router.get('/products/:id', (req, res) => {
  const p = readProducts().find(x => String(x.id) === String(req.params.id));
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});


router.post('/products', requireRole('admin'), validateProductCreate, (req, res) => {
  const list = readProducts();
  const newItem = { id: Math.random().toString(36).substring(2, 10), ...req.validated };
  list.push(newItem);
  writeProducts(list);
  res.status(201).json(newItem);
});


router.put('/products/:id', requireRole('admin'), validateProductUpdate, (req, res) => {
  const list = readProducts();
  const idx = list.findIndex(x => String(x.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  list[idx] = { ...list[idx], ...req.validated };
  writeProducts(list);
  res.json(list[idx]);
});

router.delete('/products/:id', requireRole('admin'), (req, res) => {
  const list = readProducts();
  const idx = list.findIndex(x => String(x.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const removed = list.splice(idx, 1)[0];
  writeProducts(list);
  res.json(removed);
});

module.exports = router;
