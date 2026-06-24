const express = require('express');
const cors = require('cors');
const productsRouter = require('./routes/products');
const routinesRouter = require('./routes/routines');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Professional Skincare API is running' });
});

app.use('/api/products', productsRouter);
app.use('/api/routines', routinesRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});
