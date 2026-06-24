const express = require('express');
const router = express.Router();

const routines = [
  {
    id: 'r1',
    name: 'Daily Radiance Routine',
    steps: [
      { step: 1, action: 'Cleanse', product: 'Gentle Cleanser' },
      { step: 2, action: 'Treat', product: 'Hydrating Serum' },
      { step: 3, action: 'Protect', product: 'Daily Broad Spectrum SPF 50' }
    ]
  },
  {
    id: 'r2',
    name: 'Night Renewal Routine',
    steps: [
      { step: 1, action: 'Cleanse', product: 'Gentle Cleanser' },
      { step: 2, action: 'Treat', product: 'Renewal Night Cream' },
      { step: 3, action: 'Repair', product: 'Hydrating Serum' }
    ]
  }
];

router.get('/', (req, res) => {
  res.json(routines);
});

router.get('/:id', (req, res) => {
  const routine = routines.find((item) => item.id === req.params.id);
  if (!routine) {
    return res.status(404).json({ error: 'Routine not found' });
  }
  res.json(routine);
});

module.exports = router;
