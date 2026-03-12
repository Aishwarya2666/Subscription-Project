import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';
import { CreditCard, ShieldCheck } from 'lucide-react';

const SubscriptionForm = ({ plan }) => {
  const { subscribe, loading } = useSubscription();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (formData.cardNumber.length < 16) {
        throw new Error('Please enter a valid 16-digit card number.');
      }
      await subscribe(plan.id, formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Payment failed');
    }
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '450px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h3 className="heading-md">Payment Details</h3>
        <p className="text-muted">Complete your subscription to {plan.name}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Name on Card</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            className="form-input" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="cardNumber">Card Number</label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
              <CreditCard size={18} />
            </span>
            <input 
              type="text" 
              id="cardNumber" 
              name="cardNumber" 
              className="form-input" 
              style={{ paddingLeft: '2.5rem' }}
              value={formData.cardNumber} 
              onChange={handleChange}
              maxLength="16"
              required 
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="expiry">Expiry (MM/YY)</label>
            <input 
              type="text" 
              id="expiry" 
              name="expiry" 
              className="form-input" 
              value={formData.expiry} 
              onChange={handleChange} 
              maxLength="5"
              required 
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="cvc">CVC</label>
            <input 
              type="text" 
              id="cvc" 
              name="cvc" 
              className="form-input" 
              value={formData.cvc} 
              onChange={handleChange} 
              maxLength="4"
              required 
            />
          </div>
        </div>

        {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Processing...' : `Pay ₹${plan.price}`}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
          <ShieldCheck size={14} />
          <span>Payments are secure and encrypted</span>
        </div>
      </form>
    </div>
  );
};

export default SubscriptionForm;
