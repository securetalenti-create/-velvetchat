import { createClient } from '@/lib/supabase/server';
import { Users, MessageCircle, Wallet, AlertCircle } from 'lucide-react';

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Fetch stats
  const [
    { count: totalUsers },
    { count: totalCharacters },
    { count: activeCharacters },
    { count: pendingTopups },
    { count: pendingReports },
    { count: totalConversations },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('characters').select('*', { count: 'exact', head: true }),
    supabase.from('characters').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('topup_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('reports').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('conversations').select('*', { count: 'exact', head: true }),
  ]);

  // Recent activity
  const { data: recentTopups } = await supabase
    .from('topup_requests')
    .select('*, profiles(email)')
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
    .limit(5);

  const { data: recentReports } = await supabase
    .from('reports')
    .select('*, profiles!reports_reporter_id_fkey(email)')
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Dashboard Overview</h2>
        <p className="text-text-muted">Monitor platform activity and manage operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-text-muted">Total Users</h3>
            <Users className="w-8 h-8 text-accent" />
          </div>
          <p className="text-3xl font-bold">{totalUsers || 0}</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-text-muted">Characters</h3>
            <MessageCircle className="w-8 h-8 text-accent" />
          </div>
          <p className="text-3xl font-bold">{activeCharacters || 0}<span className="text-text-muted text-lg">/{totalCharacters || 0}</span></p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-text-muted">Conversations</h3>
            <MessageCircle className="w-8 h-8 text-accent" />
          </div>
          <p className="text-3xl font-bold">{totalConversations || 0}</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-text-muted">Pending Items</h3>
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-3xl font-bold">{(pendingTopups || 0) + (pendingReports || 0)}</p>
        </div>
      </div>

      {/* Pending Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pending Top-ups */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4 flex items-center justify-between">
            Pending Top-ups
            {pendingTopups > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {pendingTopups}
              </span>
            )}
          </h3>
          {recentTopups && recentTopups.length > 0 ? (
            <div className="space-y-3">
              {recentTopups.map((topup: any) => (
                <div key={topup.id} className="bg-background-lighter rounded-lg p-3">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm text-text">{topup.profiles?.email}</span>
                    <span className="text-accent font-semibold">₦{topup.amount_ngn.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-text-muted">{topup.credits} credits</p>
                </div>
              ))}
              <a href="/admin/topups" className="text-accent hover:underline text-sm block text-center">
                View all →
              </a>
            </div>
          ) : (
            <p className="text-text-muted text-center py-4">No pending top-ups</p>
          )}
        </div>

        {/* Pending Reports */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4 flex items-center justify-between">
            Pending Reports
            {pendingReports > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {pendingReports}
              </span>
            )}
          </h3>
          {recentReports && recentReports.length > 0 ? (
            <div className="space-y-3">
              {recentReports.map((report: any) => (
                <div key={report.id} className="bg-background-lighter rounded-lg p-3">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm text-text">{report.profiles?.email}</span>
                  </div>
                  <p className="text-xs text-text-muted line-clamp-2">{report.reason}</p>
                </div>
              ))}
              <a href="/admin/reports" className="text-accent hover:underline text-sm block text-center">
                View all →
              </a>
            </div>
          ) : (
            <p className="text-text-muted text-center py-4">No pending reports</p>
          )}
        </div>
      </div>
    </div>
  );
}
