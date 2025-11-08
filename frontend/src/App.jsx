// frontend/src/App.jsx
import { useState } from 'react'
import './styles.css'
import ProductGrid from './components/ProductGrid'
import Cart from './components/Cart'
import CheckoutModal from './components/CheckoutModal'

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [open, setOpen] = useState(false)
  const [receipt, setReceipt] = useState(null)

  return (
    <div className="container">
      <header className="row" style={{ marginBottom: 16 }}>
        <h1>Vibe Commerce</h1>
      </header>

      {receipt && (
        <div className="card" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
          <h3>Receipt</h3>
          <p><strong>Total:</strong> ₹{(receipt.total/100).toFixed(2)}</p>
          <p><strong>Time:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
          <details>
            <summary>Items</summary>
            <ul>
              {receipt.items.map((it,i)=>(
                <li key={i}>{it.qty}× {it.name} — ₹{(it.price*it.qty/100).toFixed(2)}</li>
              ))}
            </ul>
          </details>
        </div>
      )}

      <ProductGrid onAdded={() => setRefreshKey(k=>k+1)} />
      <Cart key={refreshKey} onCheckoutClick={() => setOpen(true)} />
      <CheckoutModal
        open={open}
        onClose={() => setOpen(false)}
        onReceipt={(r)=>{ setReceipt(r); setOpen(false); setRefreshKey(k=>k+1); }}
      />
    </div>
  )
}
