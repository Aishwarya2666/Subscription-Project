import { useParams, Navigate, Link } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';
import SubscriptionForm from '../components/SubscriptionForm';
import { ArrowLeft } from 'lucide-react';

const Subscribe = () => {
  const { planId } = useParams();
  const { plans, loading } = useSubscription();

  if (loading && plans.length === 0) {
    return <div className="text-center" style={{ marginTop: '4rem' }}>Loading plan details...</div>;
  }

  const plan = plans.find(p => p.id === planId);

  if (!plan) {
    return <Navigate to="/pricing" replace />;
  }

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/pricing" className="btn btn-secondary" style={{ display: 'inline-flex', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
          <ArrowLeft size={16} /> Back to Pricing
        </Link>
      </div>
      
      <div className="text-center" style={{ marginBottom: '3rem' }}>
        <h1 className="heading-lg">Complete Your Subscription</h1>
        <p className="text-muted">You have selected the <span className="text-primary" style={{ fontWeight: '600' }}>{plan.name}</span>.</p>
      </div>

      <SubscriptionForm plan={plan} />
    </div>
  );
};

export default Subscribe;
