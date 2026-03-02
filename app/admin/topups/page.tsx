import { createClient } from '@/lib/supabase/server';
import { formatDistanceToNow } from 'date-fns';
import ApproveTopupButton from '@/components/admin/ApproveTopupButton';
import RejectTopupButton from '@/components/admin/RejectTopupButton';

export default async function AdminTopupsPage() {
  const supabase = await createClient();

  const { data: topups } = await supabase
    .from('topup_requests')
    .select('*, profiles(email, full_name)')
    .order('created_at', { ascending: false });

  const pending = topups?.filter((t) => t.status === 'pending') || [];
  const processed = topups?.filter((t) => t.status !== 'pending') || [];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold">Top-up Requests</h2>
        <p className="text-text-muted">Manage credit top-up requests</p>
      </div>

      {/* Pending Requests */}
      <div>
        <h3 className="text-xl font-semibold mb-4 flex items-center justify-between">
          Pending Requests
          {pending.length > 0 && (
            <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">
              {pending.length}
            </span>
          )}
        </h3>
        {pending.length > 0 ? (
          <div className="space-y-3">
            {pending.map((topup: any) => (
              <div key={topup.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold">{topup.profiles?.email}</p>
                    <p className="text-sm text-text-muted">{topup.profiles?.full_name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-accent">₦{topup.amount_ngn.toLocaleString()}</p>
                    <p className="text-sm text-text-muted">{topup.credits} credits</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-text-dark">Payment Method:</span>
                    <span className="ml-2 text-text">{topup.payment_method || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-text-dark">Reference:</span>
                    <span className="ml-2 text-text font-mono text-xs">{topup.payment_reference || 'N/A'}</span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-text-dark">Requested:</span>
                    <span className="ml-2 text-text">
                      {formatDistanceToNow(new Date(topup.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-3 pt-4 border-t border-text-dark/20">
                  <ApproveTopupButton requestId={topup.id} />
                  <RejectTopupButton requestId={topup.id} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-8">
            <p className="text-text-muted">No pending top-up requests</p>
          </div>
        )}
      </div>

      {/* Processed Requests */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Recently Processed</h3>
        {processed.length > 0 ? (
          <div className="space-y-3">
            {processed.slice(0, 10).map((topup: any) => (
              <div key={topup.id} className="card bg-background-lighter">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{topup.profiles?.email}</p>
                    <p className="text-sm text-text-muted">
                      {topup.credits} credits • ₦{topup.amount_ngn.toLocaleString()}
                    </p>
                    <p className="text-xs text-text-dark mt-1">
                      {formatDistanceToNow(new Date(topup.updated_at), { addSuffix: true })}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      topup.status === 'approved'
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-red-500/10 text-red-500'
                    }`}
                  >
                    {topup.status}
                  </span>
                </div>
                {topup.admin_notes && (
                  <p className="mt-2 text-sm text-text-muted italic">Note: {topup.admin_notes}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-8">
            <p className="text-text-muted">No processed requests</p>
          </div>
        )}
      </div>
    </div>
  );
}
