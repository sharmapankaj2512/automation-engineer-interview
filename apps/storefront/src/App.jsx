import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export default function App() {
  const [products, setProducts] = useState([]);
  const socketRef = useRef(null);

  useEffect(() => {
    fetch('/products')
      .then((r) => r.json())
      .then(setProducts);

    const socket = io('');
    socketRef.current = socket;

    socket.on('stock-update', ({ productId, stock }) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, stock } : p))
      );
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 600, margin: '0 auto' }}>
      <h1>Storefront</h1>
      {products.map((product) => (
        <div
          key={product.id}
          data-testid={`product-row-${product.id}`}
          style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}
        >
          <span style={{ flex: 1 }}>{product.name}</span>
          <span
            data-testid={`availability-badge-${product.id}`}
            style={{
              padding: '4px 10px',
              borderRadius: 4,
              background: product.stock > 0 ? '#d4edda' : '#f8d7da',
              color: product.stock > 0 ? '#155724' : '#721c24',
            }}
          >
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      ))}
    </div>
  );
}
