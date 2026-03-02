# 🚀 VelvetChat Quick Start

Get VelvetChat running in 15 minutes!

## ⚡ TL;DR - Fastest Path to Running

```bash
# 1. Install dependencies
cd velvetchat
pnpm install

# 2. Set up Supabase (run 3 SQL migrations in Supabase dashboard)

# 3. Create .env.local with your keys

# 4. Create admin & start
pnpm run setup
pnpm dev

# Visit http://localhost:3000
```

## 📝 Step-by-Step

### 1. Install Dependencies (2 min)
```bash
cd velvetchat
pnpm install
```

### 2. Set Up Supabase Database (5 min)
1. Create free account at [supabase.com](https://supabase.com)
2. Create new project
3. Go to **SQL Editor**
4. Run these 3 files in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_row_level_security.sql`
   - `supabase/migrations/003_messaging_functions.sql`

### 3. Get API Keys (3 min)

**Supabase:**
- Project Settings → API
- Copy: URL, anon key, service_role key

**Paystack:**
- [dashboard.paystack.com](https://dashboard.paystack.com)
- Settings → API Keys
- Copy: Test Public Key, Test Secret Key

### 4. Configure Environment (2 min)

Create `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxx
PAYSTACK_SECRET_KEY=sk_test_xxx
ADMIN_EMAIL=admin@velvetchat.com
ADMIN_PASSWORD=Admin123!Secure
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Create Admin & Launch (3 min)
```bash
pnpm run setup
pnpm dev
```

Visit **http://localhost:3000**

## ✅ Verify It Works

1. **Homepage** - Should load with VelvetChat branding
2. **Sign in as admin** - Use credentials from .env.local
3. **Create a character** - Admin → Characters → Create
4. **Test user flow** - Sign up new user (incognito window)
5. **Buy credits** - Use test card: 4084 0840 8408 4081
6. **Chat** - Send a message, verify credits deducted

## 🎯 Next Steps

- [ ] Create 5+ characters for variety
- [ ] Customize brand colors in `tailwind.config.ts`
- [ ] Review legal pages
- [ ] Test complete payment flow
- [ ] Read DEPLOYMENT.md for production

## 🆘 Troubleshooting

**"pnpm: command not found"**
```bash
npm install -g pnpm
```

**Admin setup fails**
- Check Supabase keys in .env.local
- Verify all 3 migrations ran successfully

**Characters not showing**
- Create a character as admin first
- Make sure it's marked as "Active"

## 📚 Full Documentation

- **SETUP_GUIDE.md** - Detailed setup instructions
- **README.md** - Complete feature overview
- **DEPLOYMENT.md** - Production deployment
- **TESTING_CHECKLIST.md** - QA checklist

---

**You're ready to build!** 🎉
