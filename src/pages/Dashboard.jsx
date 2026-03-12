import { useAuth } from '../context/AuthContext';
import SubscriptionDetails from '../components/SubscriptionDetails';
import { UserCheck } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in dashboard-grid" style={{ paddingBottom: '4rem' }}>
      <div>
        <div style={{ marginBottom: '2rem' }}>
          <h1 className="heading-xl">Welcome back, {user?.name}!</h1>
          <p className="text-muted" style={{ fontSize: '1.25rem' }}>Manage your account and subscription preferences.</p>
        </div>

        <SubscriptionDetails />
      </div>

      <div>
        <div className="glass-panel text-center">
          <div style={{ display: 'inline-flex', padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '1rem' }}>
            <UserCheck size={32} className="text-success" />
          </div>
          <h3 className="heading-md">Account Status</h3>
          <p className="text-muted" style={{ marginBottom: '1rem' }}>Your account is in good standing.</p>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
            Email: {user?.email}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
