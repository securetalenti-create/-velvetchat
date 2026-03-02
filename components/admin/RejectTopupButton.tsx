'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { X, Loader2 } from 'lucide-react';

export default function RejectTopupButton({ requestId }: { requestId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleReject = async () => {
    const reason = prompt('Please enter rejection reason:');
    if (!reason) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('topup_requests')
        .update({
          status: 'rejected',
          admin_notes: reason,
        })
        .eq('id', requestId);

      if (error) throw error;

      router.refresh();
      alert('Top-up request rejected');
    } catch (error: any) {
      alert(error.message || 'Failed to reject request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleReject}
      disabled={loading}
      className="btn btn-danger flex items-center space-x-2"
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Rejecting...</span>
        </>
      ) : (
        <>
          <X className="w-4 h-4" />
          <span>Reject</span>
        </>
      )}
    </button>
  );
}
