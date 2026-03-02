# VelvetChat Setup Guide

Complete step-by-step guide to get VelvetChat running.

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js 18 or higher installed
- [ ] pnpm installed (`npm install -g pnpm`)
- [ ] Git installed
- [ ] A Supabase account (free tier works)
- [ ] A Paystack account (test mode is fine)
- [ ] A code editor (VS Code recommended)

## 🚀 Quick Start (5 Steps)

### Step 1: Install Dependencies

```bash
cd velvetchat
pnpm install
```

**Expected output**: All packages installed successfully

### Step 2: Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to finish setting up (2-3 minutes)
3. Go to **SQL Editor** in the left sidebar
4. Create a new query and run each migration file in order:

**Run Migration 1**: Copy and paste contents of `supabase/migrations/001_initial_schema.sql`
- Click "Run"
- Should see: "Success. No rows returned"

**Run Migration 2**: Copy and paste contents of `supabase/migrations/002_row_level_security.sql`
- Click "Run"
- Should see: "Success. No rows returned"

**Run Migration 3**: Copy and paste contents of `supabase/migrations/003_messaging_functions.sql`
- Click "Run"
- Should see: "Success. No rows returned"

5. Verify tables created:
   - Go to **Table Editor**
   - You should see: profiles, characters, conversations, messages, etc.

### Step 3: Get Your API Keys

**Supabase Keys:**
1. Go to **Project Settings** → **API**
2. Copy these values:
   - Project URL (starts with https://)
   - anon public key (starts with eyJ...)
   - service_role key (starts with eyJ...) - Click "Reveal" first

**Paystack Keys:**
1. Go to [paystack.com](https://paystack.com) and sign in
2. Go to **Settings** → **API Keys & Webhooks**
3. Copy:
   - Test Public Key (starts with pk_test_)
   - Test Secret Key (starts with sk_test_)

### Step 4: Create Environment File

Create a file named `.env.local` in the `velvetchat` folder:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx

# Paystack Configuration
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxx

# Admin Setup
ADMIN_EMAIL=admin@velvetchat.com
ADMIN_PASSWORD=Admin123!SecurePassword

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Replace** the `xxxxx` values with your actual keys from Step 3.

### Step 5: Create Admin Account & Start

```bash
# Create the admin account
pnpm run setup

# Start the development server
pnpm dev
```

**Expected output:**
```
✅ Admin user created in auth
✅ Admin profile updated

📧 Admin account created successfully!
   Email: admin@velvetchat.com
   Password: Admin123!SecurePassword

⚠️  Please change the password after first login!
```

Then:
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
```

Visit **http://localhost:3000** in your browser!

## ✅ Verify Everything Works

### 1. Test Homepage
- Go to http://localhost:3000
- You should see the VelvetChat landing page
- Click around the navigation

### 2. Sign In as Admin
- Click "Sign In" 
- Use credentials:
  - Email: `admin@velvetchat.com`
  - Password: (the one you set in .env.local)
- You should see an "Admin" link in the header

### 3. Create Your First Character
- Click "Admin" in header
- Click "Characters" in sidebar
- Click "Create Character"
- Fill in the form:
  ```
  Name: Luna
  Slug: luna
  Tagline: Your friendly AI companion
  Description: A cheerful and engaging character who loves to chat
  Personality Story: Luna is a warm and friendly character with a bubbly personality...
  Message Cost: 5
  ✓ Active
  ```
- Click "Create Character"

### 4. Test User Flow (New Incognito Window)
- Open a new incognito/private window
- Go to http://localhost:3000
- Click "Get Started"
- Create a test user account
- Browse characters (you should see Luna)
- Click "Add Credits" (wallet will be empty)
- Try purchasing credits with Paystack test card

### 5. Test Payment (Use Paystack Test Card)
When buying credits, use:
- **Card**: 4084 0840 8408 4081
- **Expiry**: Any future date
- **CVV**: 408
- **PIN**: 0000

Payment should succeed and credits should appear in wallet.

### 6. Test Messaging
- Click on Luna character
- Click "Start Conversation"
- Send a message
- Credits should be deducted
- Message should appear in chat

## 🎨 Customization Options

### Change Brand Colors

Edit `velvetchat/tailwind.config.ts`:

```typescript
colors: {
  primary: '#2B0A3D', // Deep velvet purple
  accent: '#7C3AED',  // Bright purple
  // Change these to your brand colors
}
```

### Modify Credit Packages

1. Sign in as admin
2. Go to `/admin/packages`
3. Create/edit packages with your pricing

### Adjust Message Costs

Set different costs per character when creating/editing characters.

## 🐛 Common Issues & Solutions

### Issue: "pnpm: command not found"
**Solution:**
```bash
npm install -g pnpm
```

### Issue: Admin setup fails
**Solution:**
- Check your Supabase keys are correct in `.env.local`
- Make sure all 3 migrations ran successfully
- Try running `pnpm run setup` again

### Issue: "Missing environment variables"
**Solution:**
- Make sure `.env.local` file exists in the `velvetchat` folder
- Check all variables are filled in (no xxxxx placeholders)
- Restart the dev server after changing .env.local

### Issue: Characters not showing
**Solution:**
- Make sure you created at least one character as admin
- Check the character is marked as "Active"
- Refresh the page

### Issue: Payment verification fails
**Solution:**
- Check `NEXT_PUBLIC_APP_URL` is set correctly
- Verify Paystack test keys are correct
- Use the exact test card numbers provided

### Issue: Messages not sending
**Solution:**
- Check user has enough credits
- Verify character message cost is set
- Check browser console for errors

### Issue: Real-time not working
**Solution:**
- Check Supabase project has Realtime enabled (on by default)
- Look for WebSocket errors in browser console
- Refresh the page

## 📚 Next Steps

After successful setup:

1. **Change Admin Password**
   - Sign in as admin
   - Go to profile settings
   - Update to a secure password

2. **Create More Characters**
   - Add variety to your platform
   - Set different pricing tiers
   - Add personality and descriptions

3. **Test Complete Flow**
   - Create test user
   - Buy credits
   - Chat with characters
   - Check transaction history

4. **Customize Branding**
   - Update colors
   - Modify landing page copy
   - Add your logo

5. **Prepare for Production**
   - Get Paystack live keys
   - Set up custom domain
   - Deploy to Vercel

## 🚀 Ready for Production?

See **DEPLOYMENT.md** for production deployment guide.

## 💬 Need Help?

If you're stuck:
1. Check this guide again carefully
2. Review the error messages
3. Check the README.md for more details
4. Verify all prerequisites are met

---

**You're all set! 🎉** Start building your character roster and testing the platform.
