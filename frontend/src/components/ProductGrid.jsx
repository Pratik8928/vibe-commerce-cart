import { useEffect, useState } from 'react'
import { fetchProducts, addToCart } from '../api'

export default function ProductGrid({ onAdded }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading products…</p>

  return (
    <div className="grid">
      {products.map(p => (
        <div key={p.id} className="card">
          <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: 10 }} />
          <h3>{p.name}</h3>
          <div className="row">
            <span className="badge">₹{(p.price/100).toFixed(2)}</span>
            <button className="btn" onClick={async () => { await addToCart(p.id, 1); onAdded?.(); }}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
