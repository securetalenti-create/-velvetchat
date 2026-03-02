# VelvetChat - Interactive Digital Entertainment Platform

VelvetChat is a premium web application that enables users to engage in real-time conversations with fictional characters through a credit-based messaging system.

## ⚠️ Important Platform Notice

**VelvetChat is an interactive digital entertainment platform providing fictional character conversations for entertainment purposes only.**

- No real-world meetings or services are facilitated
- All interactions occur digitally inside the platform
- All characters are entirely fictional
- For entertainment purposes only

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Realtime)
- **Payment**: Paystack Integration
- **Validation**: Zod + React Hook Form
- **Package Manager**: pnpm

## ✨ Features

### User Features
- ✅ Email/password authentication
- ✅ Browse and search fictional characters
- ✅ Real-time messaging with characters
- ✅ Credit-based payment system
- ✅ Secure Paystack payment integration
- ✅ Wallet and transaction history
- ✅ Conversation management
- ✅ User profile management

### Admin Features
- ✅ Complete admin dashboard
- ✅ Character management (create, edit, activate/deactivate)
- ✅ User management and banning
- ✅ Credit package configuration
- ✅ Top-up request approval
- ✅ Report management
- ✅ Platform analytics

### Security
- ✅ Row Level Security (RLS) policies
- ✅ Atomic credit transactions
- ✅ Encrypted data storage
- ✅ Secure payment processing
- ✅ Input validation and sanitization

## 📋 Prerequisites

- Node.js 18+ installed
- pnpm package manager
- Supabase account
- Paystack account (for payments)

## 🛠️ Installation

### 1. Clone and Install Dependencies

```bash
cd velvetchat
pnpm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings → API to get your credentials
3. Go to SQL Editor and run the migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_row_level_security.sql`
   - `supabase/migrations/003_messaging_functions.sql`

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Paystack Configuration
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxx

# Admin Setup
ADMIN_EMAIL=admin@velvetchat.com
ADMIN_PASSWORD=ChangeThisPassword123!

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Create Admin Account

```bash
pnpm run setup
```

This will create your first admin account using the credentials from `.env.local`.

### 5. Run Development Server

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

## 📦 Database Schema

### Core Tables
- `profiles` - User profiles with credit balance
- `characters` - Fictional characters with configurable pricing
- `conversations` - User-character conversation sessions
- `messages` - Chat messages with credit tracking
- `wallet_ledger` - Complete transaction history
- `credit_packages` - Configurable credit bundles
- `topup_requests` - Payment verification records
- `reports` - User content reports
- `bans` - User ban records

### Key Features
- Atomic credit transactions (no race conditions)
- Row Level Security on all tables
- Automatic profile creation on signup
- Real-time message subscriptions

## 💳 Payment Integration

VelvetChat uses Paystack for payment processing:

1. **Test Mode**: Use Paystack test keys for development
2. **Live Mode**: Switch to live keys in production

### Test Cards (Paystack)
- Success: `4084 0840 8408 4081` (CVV: 408, PIN: 0000)
- Declined: `5060 6666 6666 6666`

## 🎨 Customization

### Brand Colors (tailwind.config.ts)
```typescript
primary: '#2B0A3D'
accent: '#7C3AED'
background: '#0B0B0F'
```

### Credit Packages (Admin Dashboard)
- Navigate to `/admin/packages`
- Add, edit, or disable packages
- Default: 100/₦3000, 250/₦7000, 600/₦15000

### Character Pricing
- Set per-character message costs
- Default: 5 credits per message
- Configurable in character creation/editing

## 🔒 Security Best Practices

### Production Checklist
- [ ] Change admin password immediately after setup
- [ ] Use strong passwords (min 12 characters)
- [ ] Switch Paystack to live mode
- [ ] Enable Supabase email confirmations
- [ ] Set up custom domain with SSL
- [ ] Configure CORS properly
- [ ] Enable Vercel security headers
- [ ] Review and test RLS policies
- [ ] Set up monitoring and alerts

### Environment Variables (Vercel)
Add all `.env.local` variables to Vercel:
1. Go to Project Settings → Environment Variables
2. Add each variable individually
3. Redeploy after adding variables

## 🚀 Deployment (Vercel)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

### 2. Deploy to Vercel
1. Import your GitHub repository
2. Add environment variables
3. Deploy

### 3. Post-Deployment
- Set `NEXT_PUBLIC_APP_URL` to your production domain
- Update Paystack callback URL
- Test payment flow
- Create initial characters

## 📱 Admin Access

After setup, access the admin dashboard:

1. Sign in with admin credentials
2. Navigate to `/admin`
3. Start by creating characters

### First Steps
1. Create 2-3 sample characters
2. Configure credit packages if needed
3. Test the complete user flow
4. Review reports and moderation tools

## 🧪 Testing

### Manual Testing Checklist
- [ ] Sign up new user
- [ ] Browse characters
- [ ] Purchase credits (test mode)
- [ ] Start conversation
- [ ] Send messages (verify credit deduction)
- [ ] Check transaction history
- [ ] Test admin functions
- [ ] Test ban/unban flow
- [ ] Verify RLS policies

## 📖 Key Routes

### Public Routes
- `/` - Landing page
- `/characters` - Browse characters
- `/characters/[slug]` - Character profile
- `/auth/signup` - User registration
- `/auth/signin` - User login

### Protected Routes (Requires Auth)
- `/chat/[characterId]` - Chat interface
- `/conversations` - Conversation list
- `/wallet` - Credit wallet
- `/wallet/verify` - Payment verification

### Admin Routes (Requires Admin Role)
- `/admin` - Admin dashboard
- `/admin/characters` - Character management
- `/admin/users` - User management
- `/admin/topups` - Payment approvals
- `/admin/packages` - Credit packages
- `/admin/reports` - Content reports

### Legal Pages
- `/legal/terms` - Terms of Service
- `/legal/privacy` - Privacy Policy
- `/legal/content-policy` - Content Policy

## 🆘 Troubleshooting

### "Insufficient credits" error
- Check user's credit balance in database
- Verify character message_cost is set
- Ensure wallet_ledger is recording transactions

### Messages not appearing in real-time
- Check Supabase Realtime is enabled
- Verify RLS policies allow reading messages
- Check browser console for WebSocket errors

### Payment verification failing
- Verify Paystack secret key is correct
- Check callback URL matches app URL
- Review Paystack dashboard for transaction status

### Admin setup fails
- Ensure service role key is correct
- Check database migrations ran successfully
- Verify profiles table exists

## 📄 License

This is a commercial application. All rights reserved.

## 🤝 Support

For platform-related questions:
- Check documentation above
- Review legal pages for policy questions
- Contact support through platform

---

**Remember**: VelvetChat provides fictional digital entertainment interactions only. No real-world services are facilitated.
