import { useEffect, useState } from 'react'
import { getCart, removeCartItem } from '../api'

export default function Cart({ onCheckoutClick }) {
  const [cart, setCart] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    getCart().then((data) => setCart(data)).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  if (loading) return <p>Loading cart…</p>

  return (
    <div className="card" style={{ marginTop: 16 }}>
      <h2>Cart</h2>
      {cart.items.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div key={item.id} className="row">
              <div className="row" style={{ gap: 8 }}>
                <img src={item.image} alt={item.name} width={48} height={48} style={{ borderRadius: 8 }} />
                <div>
                  <div>{item.name}</div>
                  <small>Qty: {item.qty}</small>
                </div>
              </div>
              <div className="row" style={{ gap: 8 }}>
                <span>₹{((item.price * item.qty) / 100).toFixed(2)}</span>
                <button className="btn light" onClick={async () => { await removeCartItem(item.id); load() }}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="row" style={{ marginTop: 12 }}>
            <strong>Total</strong>
            <strong>₹{(cart.total / 100).toFixed(2)}</strong>
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={onCheckoutClick} disabled={cart.items.length === 0}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
