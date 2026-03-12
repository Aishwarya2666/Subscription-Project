import { useEffect } from 'react';
import { useSubscription } from '../context/SubscriptionContext';
import PlanCard from '../components/PlanCard';

const Pricing = () => {
  const { plans, activeSubscription, loading } = useSubscription();

  if (loading && plans.length === 0) {
    return <div className="text-center" style={{ marginTop: '4rem' }}>Loading plans...</div>;
  }

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div className="text-center" style={{ marginBottom: '3rem' }}>
        <h1 className="heading-xl">Simple, transparent pricing</h1>
        <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Choose the plan that best fits your needs. 
          {activeSubscription && <span style={{ display: 'block', marginTop: '0.5rem', color: 'var(--secondary)' }}>You are currently on the {activeSubscription.plan.name} plan.</span>}
        </p>
      </div>

      <div className="plan-cards">
        {plans.map((plan) => (
          <PlanCard 
            key={plan.id} 
            plan={plan} 
            isPopular={plan.id === 'price_annual'} 
          />
        ))}
      </div>
    </div>
  );
};

export default Pricing;
