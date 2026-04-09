import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const SubscriptionContext = createContext();

export const useSubscription = () => useContext(SubscriptionContext);

const mockPlans = [
  { id: 'price_basic_monthly', name: 'Basic Monthly', price: 499, interval: 'month', features: ['Basic features', 'Standard support', '5GB Storage'] },
  { id: 'price_basic_annual', name: 'Basic Annual', price: 4999, interval: 'year', features: ['Basic features', 'Standard support', '50GB Storage', '2 months free'] },
  { id: 'price_monthly', name: 'Pro Monthly', price: 1299, interval: 'month', features: ['All basic features', 'Priority support', '10GB Storage'] },
  { id: 'price_annual', name: 'Pro Annual', price: 12999, interval: 'year', features: ['All basic features', 'Priority support', '100GB Storage', '2 months free'] },
  { id: 'price_enterprise_monthly', name: 'Enterprise Monthly', price: 2999, interval: 'month', features: ['All pro features', '24/7 Phone support', 'Unlimited Storage', 'Custom branding'] },
  { id: 'price_enterprise_annual', name: 'Enterprise Annual', price: 29999, interval: 'year', features: ['All pro features', '24/7 Phone support', 'Unlimited Storage', 'Custom branding', 'Dedicated account manager'] },
];

export const SubscriptionProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [activeSubscription, setActiveSubscription] = useState(null);
  const [loading, setLoading] = useState(false);

  // GET /plans
  const fetchPlans = async () => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        setPlans(mockPlans);
        setLoading(false);
        resolve(mockPlans);
      }, 500);
    });
  };

  // GET /user/subscription
  const fetchUserSubscription = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const storedSub = localStorage.getItem(`sub_${user?.id}`);
        if (storedSub) {
          const parsedSub = JSON.parse(storedSub);
          setActiveSubscription(parsedSub);
          resolve(parsedSub);
        } else {
          setActiveSubscription(null);
          resolve(null);
        }
        setLoading(false);
      }, 600);
    });
  };

  // POST /subscribe
  const subscribe = async (planId, paymentDetails) => {
    setLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!paymentDetails.cardNumber || paymentDetails.cardNumber.length < 16) {
          setLoading(false);
          return reject(new Error('Invalid card details'));
        }
        
        const plan = mockPlans.find(p => p.id === planId);
        const newSub = {
          id: `sub_${Math.random().toString(36).substr(2, 9)}`,
          plan,
          status: 'active',
          currentPeriodEnd: new Date(new Date().setMonth(new Date().getMonth() + (plan.interval === 'year' ? 12 : 1))).toISOString(),
          autoRenew: true
        };
        
        localStorage.setItem(`sub_${user?.id}`, JSON.stringify(newSub));
        setActiveSubscription(newSub);
        setLoading(false);
        resolve(newSub);
      }, 1500); // Simulate network & stripe processing
    });
  };

  const toggleAutoRenew = () => {
    if (activeSubscription) {
      const updatedSub = { ...activeSubscription, autoRenew: !activeSubscription.autoRenew };
      setActiveSubscription(updatedSub);
      localStorage.setItem(`sub_${user?.id}`, JSON.stringify(updatedSub));
    }
  };

  useEffect(() => {
    fetchPlans();
    if (isAuthenticated) {
      fetchUserSubscription();
    } else {
      setActiveSubscription(null);
    }
  }, [isAuthenticated, user]);

  return (
    <SubscriptionContext.Provider value={{
      plans,
      activeSubscription,
      loading,
      subscribe,
      toggleAutoRenew,
      fetchUserSubscription
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
};
