'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function VerifyPaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reference = searchParams.get('reference');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [creditsAdded, setCreditsAdded] = useState(0);

  useEffect(() => {
    if (!reference) {
      setStatus('error');
      setMessage('No payment reference found');
      return;
    }

    const verifyPayment = async () => {
      try {
        const response = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ reference }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setStatus('success');
          setMessage(data.message);
          setCreditsAdded(data.credits_added);
        } else {
          setStatus('error');
          setMessage(data.error || 'Payment verification failed');
        }
      } catch (error: any) {
        setStatus('error');
        setMessage(error.message || 'Failed to verify payment');
      }
    };

    verifyPayment();
  }, [reference]);

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="container-custom max-w-md">
        <div className="card text-center space-y-6">
          {status === 'loading' && (
            <>
              <Loader2 className="w-16 h-16 text-accent mx-auto animate-spin" />
              <h2 className="text-2xl font-bold">Verifying Payment...</h2>
              <p className="text-text-muted">Please wait while we confirm your transaction</p>
            </>
          )}

          {status === 'success' && (
            <>
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h2 className="text-2xl font-bold text-green-500">Payment Successful!</h2>
              <p className="text-text-muted">{message}</p>
              <div className="py-4">
                <p className="text-4xl font-bold text-accent">{creditsAdded}</p>
                <p className="text-text-muted">credits added to your wallet</p>
              </div>
              <div className="space-y-3">
                <Link href="/characters" className="btn btn-primary w-full block">
                  Start Chatting
                </Link>
                <Link href="/wallet" className="btn btn-secondary w-full block">
                  View Wallet
                </Link>
              </div>
            </>
          )}

          {status === 'error' && (
            <>
              <XCircle className="w-16 h-16 text-red-500 mx-auto" />
              <h2 className="text-2xl font-bold text-red-500">Payment Failed</h2>
              <p className="text-text-muted">{message}</p>
              <div className="space-y-3">
                <Link href="/wallet" className="btn btn-primary w-full block">
                  Try Again
                </Link>
                <Link href="/support" className="btn btn-secondary w-full block">
                  Contact Support
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
