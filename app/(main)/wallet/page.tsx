import { redirect } from 'next/navigation';
import { getProfile } from '@/lib/auth/session';
import { createClient } from '@/lib/supabase/server';
import { CreditPackage, WalletLedger } from '@/types';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import CreditPackageCard from '@/components/wallet/CreditPackageCard';

export default async function WalletPage() {
  const profile = await getProfile();

  if (!profile) {
    redirect('/auth/signin');
  }

  const supabase = await createClient();

  // Fetch credit packages
  const { data: packages } = await supabase
    .from('credit_packages')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  // Fetch recent transactions
  const { data: transactions } = await supabase
    .from('wallet_ledger')
    .select('*')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false })
    .limit(10);

  return (
    <div className="py-12">
      <div className="container-custom max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Wallet</span>
          </h1>
          <p className="text-text-muted">Manage your credits and top-up balance</p>
        </div>

        {/* Current Balance */}
        <div className="card bg-gradient-to-br from-accent to-primary text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 mb-2">Current Balance</p>
              <h2 className="text-5xl font-bold">{profile.credits_balance}</h2>
              <p className="text-white/80 mt-1">credits</p>
            </div>
            <Wallet className="w-20 h-20 text-white/20" />
          </div>
        </div>

        {/* Credit Packages */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Buy Credits</h2>
          {packages && packages.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg: CreditPackage) => (
                <CreditPackageCard key={pkg.id} package={pkg} userEmail={profile.email} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 card">
              <p className="text-text-muted">No credit packages available at the moment</p>
            </div>
          )}
        </div>

        {/* Transaction History */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Transaction History</h2>
          {transactions && transactions.length > 0 ? (
            <div className="space-y-3">
              {transactions.map((transaction: WalletLedger) => (
                <div key={transaction.id} className="card flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.transaction_type === 'credit'
                          ? 'bg-green-500/10 text-green-500'
                          : 'bg-red-500/10 text-red-500'
                      }`}
                    >
                      {transaction.transaction_type === 'credit' ? (
                        <ArrowUpCircle className="w-5 h-5" />
                      ) : (
                        <ArrowDownCircle className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-text">{transaction.description}</p>
                      <p className="text-sm text-text-muted flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{formatDistanceToNow(new Date(transaction.created_at), { addSuffix: true })}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        transaction.transaction_type === 'credit'
                          ? 'text-green-500'
                          : 'text-red-500'
                      }`}
                    >
                      {transaction.transaction_type === 'credit' ? '+' : '-'}
                      {transaction.amount}
                    </p>
                    <p className="text-sm text-text-muted">
                      Balance: {transaction.balance_after}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 card">
              <p className="text-text-muted">No transactions yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
