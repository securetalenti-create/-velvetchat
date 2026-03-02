'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Ban, Loader2 } from 'lucide-react';

export default function BanUserButton({ userId, userEmail }: { userId: string; userEmail: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleBan = async () => {
    const reason = prompt(`Ban user ${userEmail}?\n\nPlease enter reason:`);
    if (!reason) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc('ban_user', {
        p_user_id: userId,
        p_reason: reason,
      });

      if (error) throw error;

      router.refresh();
      alert('User banned successfully');
    } catch (error: any) {
      alert(error.message || 'Failed to ban user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBan}
      disabled={loading}
      className="btn btn-danger flex items-center space-x-2"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          <Ban className="w-4 h-4" />
          <span>Ban</span>
        </>
      )}
    </button>
  );
}
