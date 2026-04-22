const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const products = [
  { id: 1, name: 'Wireless Headphones', stock: 10 },
  { id: 2, name: 'USB-C Cable', stock: 0 },
];

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/products', (req, res) => res.json(products));

app.post('/products/:id/stock', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Not found' });

  product.stock = Number(req.body.stock);
  io.emit('stock-update', { productId: product.id, stock: product.stock });
  res.json(product);
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
