import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Loader2, CreditCard } from 'lucide-react';

const StripeCheckoutButton = ({ plan, className = '', onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    setLoading(true);
    try {
      await createSession(plan.price);
      setPaid(true);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <button className={`btn btn-primary ${className}`} disabled>
        ✓ Subscribed
      </button>
    );
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className={`btn btn-primary ${className}`}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <CreditCard className="h-4 w-4" />
      )}
      {loading ? 'Processing...' : `Subscribe ${plan.price}/mo`}
    </button>
  );
};

export default StripeCheckoutButton;