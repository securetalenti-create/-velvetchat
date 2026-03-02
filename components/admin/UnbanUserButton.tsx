'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ShieldCheck, Loader2 } from 'lucide-react';

export default function UnbanUserButton({ userId }: { userId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleUnban = async () => {
    if (!confirm('Are you sure you want to unban this user?')) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc('unban_user', {
        p_user_id: userId,
      });

      if (error) throw error;

      router.refresh();
      alert('User unbanned successfully');
    } catch (error: any) {
      alert(error.message || 'Failed to unban user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleUnban}
      disabled={loading}
      className="btn bg-green-600 hover:bg-green-700 text-white flex items-center space-x-2"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          <ShieldCheck className="w-4 h-4" />
          <span>Unban</span>
        </>
      )}
    </button>
  );
}
