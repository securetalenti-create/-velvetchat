const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

async function setupAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('❌ Missing Supabase credentials in environment variables');
    console.error('Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local');
    process.exit(1);
  }

  if (!adminEmail || !adminPassword) {
    console.error('❌ Missing admin credentials in environment variables');
    console.error('Please set ADMIN_EMAIL and ADMIN_PASSWORD in .env.local');
    process.exit(1);
  }

  console.log('🚀 Setting up admin account...\n');

  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  try {
    // Check if admin already exists
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', adminEmail)
      .single();

    if (existingProfile) {
      if (existingProfile.role === 'admin') {
        console.log('✅ Admin account already exists');
        console.log(`   Email: ${adminEmail}`);
        console.log(`   Role: ${existingProfile.role}`);
        return;
      } else {
        // Upgrade existing user to admin
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ role: 'admin' })
          .eq('email', adminEmail);

        if (updateError) throw updateError;

        console.log('✅ Existing user upgraded to admin');
        console.log(`   Email: ${adminEmail}`);
        return;
      }
    }

    // Create new admin user
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: {
        full_name: 'Admin',
      },
    });

    if (authError) throw authError;

    console.log('✅ Admin user created in auth');

    // Update profile to admin role
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', authData.user.id);

    if (profileError) throw profileError;

    console.log('✅ Admin profile updated');
    console.log('\n📧 Admin account created successfully!');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('\n⚠️  Please change the password after first login!');
    console.log('\n🎉 Setup complete! You can now login as admin.');

  } catch (error) {
    console.error('❌ Error setting up admin:', error.message);
    process.exit(1);
  }
}

setupAdmin();
