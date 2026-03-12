import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';
import { Check } from 'lucide-react';

const PlanCard = ({ plan, isPopular }) => {
  const { isAuthenticated } = useAuth();
  const { activeSubscription } = useSubscription();
  const navigate = useNavigate();

  const isCurrentPlan = activeSubscription?.plan?.id === plan.id;

  const handleSubscribeClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate(`/subscribe/${plan.id}`);
    }
  };

  return (
    <div className={`glass-panel animate-fade-in ${isPopular ? 'popular-plan' : ''}`} style={{ position: 'relative', overflow: 'hidden' }}>
      {isPopular && (
        <div style={{
          position: 'absolute', top: 0, right: 0, backgroundColor: 'var(--primary)', color: 'white',
          padding: '0.25rem 2rem', transform: 'rotate(45deg) translate(25%, -50%)',
          fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.1em'
        }}>
          POPULAR
        </div>
      )}
      
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 className="heading-md">{plan.name}</h3>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: '800' }}>₹{plan.price}</span>
          <span className="text-muted">/{plan.interval}</span>
        </div>
      </div>

      <ul style={{ listStyle: 'none', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {plan.features.map((feature, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Check size={18} className="text-success" />
            <span style={{ color: 'var(--text-main)' }}>{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        className={`btn ${isCurrentPlan ? 'btn-secondary' : 'btn-primary'}`} 
        style={{ width: '100%' }}
        onClick={handleSubscribeClick}
        disabled={isCurrentPlan}
      >
        {isCurrentPlan ? 'Current Plan' : 'Subscribe Now'}
      </button>
    </div>
  );
};

export default PlanCard;
