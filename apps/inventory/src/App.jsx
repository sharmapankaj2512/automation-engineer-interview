import { useEffect, useState } from 'react';

export default function App() {
  const [products, setProducts] = useState([]);
  const [stockInputs, setStockInputs] = useState({});

  useEffect(() => {
    fetch('/products')
      .then((r) => r.json())
      .then((data) => {
        setProducts(data);
        const inputs = {};
        data.forEach((p) => { inputs[p.id] = p.stock; });
        setStockInputs(inputs);
      });
  }, []);

  const handleSave = (id) => {
    fetch(`/products/${id}/stock`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stock: Number(stockInputs[id]) }),
    });
  };

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 600, margin: '0 auto' }}>
      <h1>Inventory Manager</h1>
      {products.map((product) => (
        <div
          key={product.id}
          data-testid={`product-row-${product.id}`}
          style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}
        >
          <span style={{ flex: 1 }}>{product.name}</span>
          <input
            type="number"
            data-testid={`stock-input-${product.id}`}
            value={stockInputs[product.id] ?? ''}
            onChange={(e) =>
              setStockInputs((prev) => ({ ...prev, [product.id]: e.target.value }))
            }
            style={{ width: 80, padding: '4px 8px' }}
          />
          <button
            data-testid={`save-button-${product.id}`}
            onClick={() => handleSave(product.id)}
          >
            Save
          </button>
        </div>
      ))}
    </div>
  );
}
