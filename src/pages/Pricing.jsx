import React from 'react';
import { Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import StripeCheckoutButton from '../components/StripeCheckoutButton';
import { Brain, Check, ArrowLeft } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$49',
      description: 'Perfect for small recruiting teams',
      features: [
        '50 talent searches per month',
        '100 outreach credits',
        'Basic AI matching',
        'Email support',
        'Standard analytics'
      ]
    },
    {
      name: 'Pro',
      price: '$99',
      description: 'For growing recruiting operations',
      features: [
        '150 talent searches per month',
        '300 outreach credits',
        'Advanced AI matching',
        'Priority support',
        'Advanced analytics',
        'Custom skill ontologies',
        'Team collaboration tools'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large-scale talent acquisition',
      features: [
        'Unlimited searches',
        'Unlimited outreach',
        'Custom AI training',
        'Dedicated support',
        'Custom integrations',
        'White-label options',
        'Advanced security'
      ]
    }
  ];

  const handleSubscriptionSuccess = (plan) => {
    console.log(`Successfully subscribed to ${plan.name}`);
    // Handle subscription success
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm">
        <div className="container py-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2 text-text-secondary hover:text-primary">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
              <div className="flex items-center gap-2">
                <Brain className="h-8 w-8 text-accent" />
                <span className="text-xl font-bold text-primary">SkillMatch AI</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <ConnectButton />
              <Link to="/login" className="text-text-secondary hover:text-primary">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="py-24">
        <div className="container">
          <div className="text-center mb-xl">
            <h1 className="text-4xl font-bold text-primary mb-md">
              Choose Your Plan
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Select the perfect plan for your recruiting needs. All plans include our core AI-powered matching technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-lg max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`card relative ${plan.popular ? 'ring-2 ring-accent' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-lg">
                  <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                  <p className="text-text-secondary mb-md">{plan.description}</p>
                  <div className="mb-md">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-text-secondary">/month</span>}
                  </div>
                </div>

                <ul className="space-y-3 mb-lg">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  {plan.price === 'Custom' ? (
                    <button className="btn btn-secondary w-full">
                      Contact Sales
                    </button>
                  ) : (
                    <StripeCheckoutButton
                      plan={plan}
                      className="w-full"
                      onSuccess={() => handleSubscriptionSuccess(plan)}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-xl text-center">
            <p className="text-text-secondary mb-md">
              All plans include a 14-day free trial. No credit card required.
            </p>
            <p className="text-sm text-text-secondary">
              Need a custom solution? <span className="text-accent cursor-pointer hover:underline">Contact our sales team</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;