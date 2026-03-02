'use client';

import { useState } from 'react';
import { CreditPackage } from '@/types';
import { Zap, Loader2 } from 'lucide-react';

interface CreditPackageCardProps {
  package: CreditPackage;
  userEmail: string;
}

export default function CreditPackageCard({ package: pkg, userEmail }: CreditPackageCardProps) {
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    setLoading(true);

    try {
      const response = await fetch('/api/payment/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          packageId: pkg.id,
          paymentMethod: 'paystack',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to initialize payment');
      }

      // Redirect to Paystack payment page
      if (data.authorization_url) {
        window.location.href = data.authorization_url;
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      alert(error.message || 'Failed to initialize payment');
      setLoading(false);
    }
  };

  return (
    <div className="card hover:border-accent/50 transition-all">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
          <Zap className="w-8 h-8 text-accent" />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-accent mb-1">{pkg.credits}</h3>
          <p className="text-text-muted text-sm">Credits</p>
        </div>
        <div className="py-4 border-y border-text-dark/20">
          <p className="text-2xl font-bold">₦{pkg.price_ngn.toLocaleString()}</p>
        </div>
        <button
          onClick={handlePurchase}
          disabled={loading}
          className="btn btn-primary w-full flex items-center justify-center"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            'Purchase Now'
          )}
        </button>
      </div>
    </div>
  );
}
