import { NextRequest, NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/supabase/server';
import { verifyPaystackPayment } from '@/lib/paystack';
import { verifyPaymentSchema } from '@/lib/validations/payment';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validation = verifyPaymentSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.errors },
        { status: 400 }
      );
    }

    const { reference } = validation.data;

    // Get top-up request
    const { data: topupRequest } = await supabase
      .from('topup_requests')
      .select('*')
      .eq('payment_reference', reference)
      .eq('user_id', user.id)
      .single();

    if (!topupRequest) {
      return NextResponse.json({ error: 'Top-up request not found' }, { status: 404 });
    }

    // Check if already processed
    if (topupRequest.status === 'approved') {
      return NextResponse.json({
        success: true,
        message: 'Payment already processed',
        credits_added: topupRequest.credits,
      });
    }

    // Verify payment with Paystack
    const paystackResponse = await verifyPaystackPayment(reference);

    if (!paystackResponse.status || paystackResponse.data.status !== 'success') {
      return NextResponse.json(
        { error: 'Payment verification failed' },
        { status: 400 }
      );
    }

    // Use admin client to update credits
    const adminSupabase = await createAdminClient();

    // Call the approve_topup_request function
    const { data: result, error: approveError } = await adminSupabase.rpc(
      'approve_topup_request',
      {
        p_request_id: topupRequest.id,
        p_admin_notes: 'Auto-approved via Paystack',
      }
    );

    if (approveError) {
      console.error('Approval error:', approveError);
      return NextResponse.json({ error: approveError.message }, { status: 500 });
    }

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified and credits added',
      credits_added: topupRequest.credits,
    });
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to verify payment' },
      { status: 500 }
    );
  }
}
