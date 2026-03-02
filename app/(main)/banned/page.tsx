import { getProfile } from '@/lib/auth/session';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { ShieldOff } from 'lucide-react';
import Link from 'next/link';

export default async function BannedPage() {
  const profile = await getProfile();

  if (!profile) {
    redirect('/auth/signin');
  }

  if (!profile.is_banned) {
    redirect('/characters');
  }

  const supabase = await createClient();

  // Get active ban details
  const { data: banData } = await supabase
    .from('bans')
    .select('*')
    .eq('user_id', profile.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="container-custom max-w-2xl">
        <div className="card text-center space-y-6">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
            <ShieldOff className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-3xl font-bold text-red-500">Account Suspended</h1>
          <p className="text-text-muted">
            Your account has been suspended and you cannot access VelvetChat services at this time.
          </p>
          {banData && (
            <div className="bg-background-lighter rounded-lg p-6 text-left">
              <h3 className="font-semibold mb-2">Reason:</h3>
              <p className="text-text-muted">{banData.reason}</p>
            </div>
          )}
          <p className="text-sm text-text-dark">
            If you believe this is a mistake, please contact our support team.
          </p>
          <Link href="/support" className="btn btn-primary inline-block">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
