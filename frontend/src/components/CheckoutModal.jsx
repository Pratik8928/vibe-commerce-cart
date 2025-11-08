import { useState } from 'react';
import { getCart, checkout } from '../api';

export default function CheckoutModal({ open, onClose, onReceipt }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const current = await getCart();                 // get latest items
      const res = await checkout({ name, email, cartItems: current.items });
      onReceipt(res.receipt);                          // let parent show receipt + close
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err?.response?.data?.error ? 'Checkout failed: invalid input' : 'Network error. Try again.');
    } finally {
      setSubmitting(false);                            // <- ensures the button resets
    }
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modalCard" onClick={e => e.stopPropagation()}>
        <h3>Checkout</h3>

        {error && (
          <div className="card" style={{ background:'#fef2f2', borderColor:'#fecaca', marginBottom: 12 }}>
            <strong style={{ color:'#991b1b' }}>{error}</strong>
          </div>
        )}

        <form
          className="row"
          style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}
          onSubmit={handleSubmit}
        >
          <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required type="email" />
          <button className="btn" disabled={submitting}>
            {submitting ? 'Processing…' : 'Pay (Mock)'}
          </button>
        </form>
      </div>
    </div>
  );
}
