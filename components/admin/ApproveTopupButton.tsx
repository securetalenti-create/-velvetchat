'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Check, Loader2 } from 'lucide-react';

export default function ApproveTopupButton({ requestId }: { requestId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleApprove = async () => {
    if (!confirm('Are you sure you want to approve this top-up request?')) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc('approve_topup_request', {
        p_request_id: requestId,
        p_admin_notes: 'Approved by admin',
      });

      if (error) throw error;

      router.refresh();
      alert('Top-up request approved successfully');
    } catch (error: any) {
      alert(error.message || 'Failed to approve request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleApprove}
      disabled={loading}
      className="btn bg-green-600 hover:bg-green-700 text-white flex items-center space-x-2"
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Approving...</span>
        </>
      ) : (
        <>
          <Check className="w-4 h-4" />
          <span>Approve</span>
        </>
      )}
    </button>
  );
}
