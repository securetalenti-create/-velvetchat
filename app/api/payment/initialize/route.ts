import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { initializePaystackPayment } from '@/lib/paystack';
import { topupRequestSchema } from '@/lib/validations/payment';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    
    // Get authenticated user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    if (profile.is_banned) {
      return NextResponse.json({ error: 'Account is banned' }, { status: 403 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validation = topupRequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.errors },
        { status: 400 }
      );
    }

    const { packageId, paymentMethod } = validation.data;

    // Get credit package
    const { data: package_ } = await supabase
      .from('credit_packages')
      .select('*')
      .eq('id', packageId)
      .eq('is_active', true)
      .single();

    if (!package_) {
      return NextResponse.json({ error: 'Package not found' }, { status: 404 });
    }

    // Initialize Paystack payment
    const paystackResponse = await initializePaystackPayment(
      profile.email,
      package_.price_ngn,
      {
        user_id: user.id,
        package_id: packageId,
        credits: package_.credits,
      }
    );

    // Create top-up request with pending status
    const { data: topupRequest, error: topupError } = await supabase
      .from('topup_requests')
      .insert({
        user_id: user.id,
        package_id: packageId,
        credits: package_.credits,
        amount_ngn: package_.price_ngn,
        payment_reference: paystackResponse.data.reference,
        payment_method: paymentMethod,
        status: 'pending',
      })
      .select()
      .single();

    if (topupError) {
      return NextResponse.json({ error: topupError.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      authorization_url: paystackResponse.data.authorization_url,
      reference: paystackResponse.data.reference,
    });
  } catch (error: any) {
    console.error('Payment initialization error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to initialize payment' },
      { status: 500 }
    );
  }
}
