import { useSubscription } from '../context/SubscriptionContext';
import { Download, Calendar, Activity, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const SubscriptionDetails = () => {
  const { activeSubscription, toggleAutoRenew } = useSubscription();

  if (!activeSubscription) {
    return (
      <div className="glass-panel text-center">
        <h3 className="heading-md">No Active Subscription</h3>
        <p className="text-muted" style={{ marginBottom: '1rem' }}>You don't have an active subscription plan right now.</p>
        <Link to="/pricing" className="btn btn-primary">View Plans</Link>
      </div>
    );
  }

  const handleDownloadInvoice = () => {
    // Mock download action
    const blob = new Blob(['Invoice Date: ' + new Date().toLocaleDateString() + '\nAmount: ₹' + activeSubscription.plan.price], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice_${activeSubscription.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="glass-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 className="heading-lg" style={{ marginBottom: '0.5rem' }}>Your Subscription</h2>
          <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={14} /> ACTIVE
          </span>
        </div>
        <button onClick={handleDownloadInvoice} className="btn btn-secondary">
          <Download size={18} /> Download Invoice
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ backgroundColor: 'rgba(0,0,0,0.15)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid var(--glass-border)' }}>
          <div className="text-muted" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={16} /> Plan
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'white' }}>{activeSubscription.plan.name}</div>
          <div className="text-muted" style={{ fontSize: '0.875rem' }}>₹{activeSubscription.plan.price} / {activeSubscription.plan.interval}</div>
        </div>
        
        <div style={{ backgroundColor: 'rgba(0,0,0,0.15)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid var(--glass-border)' }}>
          <div className="text-muted" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={16} /> Next Billing Date
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'white' }}>
            {new Date(activeSubscription.currentPeriodEnd).toLocaleDateString()}
          </div>
          <div className="text-muted" style={{ fontSize: '0.875rem' }}>
             {activeSubscription.autoRenew ? 'Will automatically renew' : 'Will expire'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
        <div>
          <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.25rem', color: 'white' }}>Auto-Renewal</h4>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>Automatically renew your subscription when it expires.</p>
        </div>
        <div className="switch-container" onClick={toggleAutoRenew}>
          <div className={`switch ${activeSubscription.autoRenew ? 'active' : ''}`}>
            <div className="switch-thumb"></div>
          </div>
          <span style={{ fontSize: '0.875rem', fontWeight: '500', color: activeSubscription.autoRenew ? 'var(--secondary)' : 'var(--text-muted)' }}>
            {activeSubscription.autoRenew ? 'ON' : 'OFF'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionDetails;
