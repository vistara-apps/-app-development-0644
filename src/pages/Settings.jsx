import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import StripeCheckoutButton from '../components/StripeCheckoutButton';
import { User, CreditCard, Bell, Shield, Save } from 'lucide-react';

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.name || '',
    email: user?.email || '',
    company: user?.user_metadata?.company || ''
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const plans = [
    {
      name: 'Starter',
      price: '$49',
      current: true,
      features: ['50 searches/month', '100 outreach credits', 'Basic AI matching']
    },
    {
      name: 'Pro',
      price: '$99',
      current: false,
      features: ['150 searches/month', '300 outreach credits', 'Advanced AI matching', 'Priority support']
    }
  ];

  const handleProfileSave = (e) => {
    e.preventDefault();
    console.log('Saving profile data:', profileData);
    // Here you would update the user profile
  };

  const handleProfileChange = (e) => {
    setProfileData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-lg">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Profile Information</h3>
              <p className="text-text-secondary">Update your personal and company information</p>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-md">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-primary mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={profileData.name}
                  onChange={handleProfileChange}
                  className="input"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className="input"
                  disabled
                />
                <p className="text-xs text-text-secondary mt-1">
                  Email cannot be changed directly. Contact support if needed.
                </p>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-primary mb-1">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={profileData.company}
                  onChange={handleProfileChange}
                  className="input"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <Save className="h-4 w-4" />
                Save Changes
              </button>
            </form>
          </div>
        );

      case 'subscription':
        return (
          <div className="space-y-lg">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Subscription Management</h3>
              <p className="text-text-secondary">Manage your current plan and billing</p>
            </div>

            <div className="grid md:grid-cols-2 gap-lg">
              {plans.map((plan, index) => (
                <div key={index} className={`card ${plan.current ? 'ring-2 ring-accent' : ''}`}>
                  <div className="flex items-center justify-between mb-md">
                    <h4 className="text-lg font-semibold text-primary">{plan.name}</h4>
                    {plan.current && (
                      <span className="bg-accent text-white px-2 py-1 rounded text-sm">
                        Current Plan
                      </span>
                    )}
                  </div>
                  
                  <div className="text-2xl font-bold text-primary mb-md">{plan.price}/mo</div>
                  
                  <ul className="space-y-1 mb-md">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-text-secondary">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {plan.current ? (
                    <button className="btn btn-secondary w-full" disabled>
                      Current Plan
                    </button>
                  ) : (
                    <StripeCheckoutButton
                      plan={plan}
                      className="w-full"
                      onSuccess={() => console.log('Subscription updated')}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="card bg-yellow-50 border-yellow-200">
              <h4 className="font-medium text-primary mb-2">Usage This Month</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Searches used:</span>
                  <span>23 / 50</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Outreach credits used:</span>
                  <span>45 / 100</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-lg">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Notification Preferences</h3>
              <p className="text-text-secondary">Choose what notifications you'd like to receive</p>
            </div>

            <div className="space-y-md">
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-primary">Email Notifications</h4>
                    <p className="text-sm text-text-secondary">Receive updates via email</p>
                  </div>
                  <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-primary">New Match Alerts</h4>
                    <p className="text-sm text-text-secondary">Get notified when new candidates match your jobs</p>
                  </div>
                  <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                </div>
              </div>

              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-primary">Response Notifications</h4>
                    <p className="text-sm text-text-secondary">Get notified when candidates respond to outreach</p>
                  </div>
                  <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                </div>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-lg">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Security Settings</h3>
              <p className="text-text-secondary">Manage your account security</p>
            </div>

            <div className="space-y-md">
              <div className="card">
                <h4 className="font-medium text-primary mb-md">Change Password</h4>
                <div className="space-y-md">
                  <input
                    type="password"
                    className="input"
                    placeholder="Current password"
                  />
                  <input
                    type="password"
                    className="input"
                    placeholder="New password"
                  />
                  <input
                    type="password"
                    className="input"
                    placeholder="Confirm new password"
                  />
                  <button className="btn btn-primary">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="card">
                <h4 className="font-medium text-primary mb-md">Two-Factor Authentication</h4>
                <p className="text-text-secondary mb-md">
                  Add an extra layer of security to your account
                </p>
                <button className="btn btn-secondary">
                  Enable 2FA
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-3xl font-bold text-primary mb-2">Settings</h1>
        <p className="text-text-secondary">Manage your account preferences and subscription</p>
      </div>

      <div className="flex gap-lg">
        {/* Sidebar */}
        <div className="w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2 px-md py-sm rounded-md text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-accent text-white'
                      : 'text-text-secondary hover:bg-gray-100 hover:text-primary'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="card">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;