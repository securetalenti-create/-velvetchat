# VelvetChat Project Structure

Complete overview of the VelvetChat codebase organization.

## 📁 Directory Structure

```
velvetchat/
├── app/                          # Next.js App Router
│   ├── (main)/                   # Main layout group
│   │   ├── layout.tsx           # Main app layout with header/footer
│   │   ├── page.tsx             # Landing page
│   │   ├── characters/          # Character pages
│   │   │   ├── page.tsx         # Characters listing
│   │   │   └── [slug]/          # Individual character
│   │   │       └── page.tsx     # Character detail
│   │   ├── chat/                # Chat interface
│   │   │   └── [characterId]/
│   │   │       └── page.tsx     # Chat page
│   │   ├── conversations/       # User conversations
│   │   │   └── page.tsx         # Conversations list
│   │   ├── wallet/              # Credit wallet
│   │   │   ├── page.tsx         # Wallet dashboard
│   │   │   └── verify/
│   │   │       └── page.tsx     # Payment verification
│   │   ├── legal/               # Legal pages
│   │   │   ├── terms/
│   │   │   ├── privacy/
│   │   │   └── content-policy/
│   │   └── banned/              # Banned user page
│   │       └── page.tsx
│   ├── admin/                    # Admin dashboard
│   │   ├── layout.tsx           # Admin layout with sidebar
│   │   ├── page.tsx             # Admin dashboard
│   │   ├── characters/          # Character management
│   │   │   ├── page.tsx         # List characters
│   │   │   ├── create/
│   │   │   └── [id]/edit/
│   │   ├── users/               # User management
│   │   │   └── page.tsx
│   │   ├── topups/              # Top-up approvals
│   │   │   └── page.tsx
│   │   └── packages/            # Credit packages
│   ├── auth/                     # Authentication
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── signin/
│   │       └── page.tsx
│   ├── api/                      # API routes
│   │   └── payment/
│   │       ├── initialize/
│   │       │   └── route.ts     # Initialize payment
│   │       └── verify/
│   │           └── route.ts     # Verify payment
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
│
├── components/                   # React components
│   ├── layout/                  # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── chat/                    # Chat components
│   │   └── ChatInterface.tsx
│   ├── wallet/                  # Wallet components
│   │   └── CreditPackageCard.tsx
│   ├── admin/                   # Admin components
│   │   ├── ApproveTopupButton.tsx
│   │   ├── RejectTopupButton.tsx
│   │   ├── BanUserButton.tsx
│   │   └── UnbanUserButton.tsx
│   └── ui/                      # UI components
│       └── User.tsx
│
├── lib/                          # Utilities and helpers
│   ├── supabase/                # Supabase clients
│   │   ├── client.ts            # Browser client
│   │   ├── server.ts            # Server client
│   │   └── middleware.ts        # Middleware client
│   ├── auth/                    # Auth helpers
│   │   └── session.ts           # Session management
│   ├── validations/             # Zod schemas
│   │   ├── auth.ts
│   │   ├── character.ts
│   │   ├── message.ts
│   │   ├── payment.ts
│   │   └── admin.ts
│   └── paystack.ts              # Paystack integration
│
├── types/                        # TypeScript types
│   ├── supabase.ts              # Database types
│   └── index.ts                 # Exported types
│
├── supabase/                     # Database migrations
│   └── migrations/
│       ├── 001_initial_schema.sql
│       ├── 002_row_level_security.sql
│       └── 003_messaging_functions.sql
│
├── scripts/                      # Utility scripts
│   └── setup-admin.js           # Admin setup script
│
├── public/                       # Static assets
│
├── .env.example                 # Environment template
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── middleware.ts                 # Next.js middleware
├── README.md                     # Main documentation
├── SETUP_GUIDE.md               # Setup instructions
├── DEPLOYMENT.md                # Deployment guide
├── TESTING_CHECKLIST.md         # Testing checklist
└── PROJECT_STRUCTURE.md         # This file
```

## 🗂️ Key Directories Explained

### `/app` - Application Routes
- Uses Next.js 14 App Router
- Server components by default
- Route groups for organization: `(main)` and `admin`
- API routes in `/api`

### `/components` - React Components
- **layout**: Header, Footer (used in layouts)
- **chat**: Real-time chat interface
- **wallet**: Credit purchasing components
- **admin**: Admin action buttons
- **ui**: Reusable UI components

### `/lib` - Business Logic
- **supabase**: Database clients for different contexts
- **auth**: Authentication and authorization helpers
- **validations**: Zod schemas for input validation
- **paystack**: Payment integration logic

### `/types` - TypeScript Definitions
- Database types generated from Supabase schema
- Exported types for use across application

### `/supabase/migrations` - Database Schema
- SQL migrations to create database structure
- Run in order: 001 → 002 → 003
- Creates tables, RLS policies, and functions

## 📄 Key Files Explained

### Configuration Files

**`package.json`**
- Dependencies and scripts
- Uses pnpm as package manager

**`tsconfig.json`**
- TypeScript configuration
- Path aliases: `@/*` points to root

**`tailwind.config.ts`**
- Tailwind CSS configuration
- Custom color theme
- Component utilities

**`next.config.js`**
- Next.js configuration
- Image domains
- Build settings

**`middleware.ts`**
- Session refresh middleware
- Runs on every request

**`.env.example`**
- Template for environment variables
- Copy to `.env.local` and fill in

### Database Migrations

**`001_initial_schema.sql`**
- Creates all database tables
- Sets up enums and indexes
- Creates triggers and functions

**`002_row_level_security.sql`**
- Enables RLS on all tables
- Defines security policies
- User/admin access control

**`003_messaging_functions.sql`**
- `send_user_message()` - Atomic message sending with credit deduction
- `get_or_create_conversation()` - Conversation management
- `add_credits()` - Admin credit granting
- `approve_topup_request()` - Payment approval
- `ban_user()` / `unban_user()` - User moderation

### Core Application Files

**`app/layout.tsx`**
- Root HTML structure
- Global metadata
- Font loading

**`app/(main)/layout.tsx`**
- Main app layout
- Includes Header and Footer
- Fetches user profile

**`app/(main)/page.tsx`**
- Landing page
- Featured characters
- How it works section

**`middleware.ts`**
- Supabase session management
- Runs on all routes except static files

## 🔄 Data Flow

### Authentication Flow
```
1. User signs up → app/auth/signup/page.tsx
2. Supabase creates auth user
3. Trigger auto-creates profile row
4. Middleware refreshes session
5. User redirected to /characters
```

### Payment Flow
```
1. User clicks "Purchase" → components/wallet/CreditPackageCard.tsx
2. POST /api/payment/initialize
3. Creates topup_request in DB
4. Redirects to Paystack
5. User completes payment
6. Paystack redirects to /wallet/verify
7. POST /api/payment/verify
8. Calls approve_topup_request()
9. Credits added atomically
10. User sees updated balance
```

### Messaging Flow
```
1. User types message → components/chat/ChatInterface.tsx
2. Calls send_user_message() function
3. Function checks credits (locked)
4. Deducts credits
5. Inserts message
6. Records transaction
7. Real-time subscription updates UI
8. Credits balance refreshed
```

### Admin Character Creation
```
1. Admin fills form → app/admin/characters/create/page.tsx
2. Client-side validation (Zod)
3. Supabase insert
4. RLS checks admin role
5. Character created
6. Redirect to list
```

## 🎨 Styling System

### Tailwind Utilities
- Custom colors in `tailwind.config.ts`
- Component classes in `globals.css`
- `.btn`, `.input`, `.card` utilities

### Color Scheme
```
primary: #2B0A3D (Deep velvet)
accent: #7C3AED (Bright purple)
background: #0B0B0F (Dark)
text: #E5E7EB (Light gray)
```

## 🔐 Security Layers

1. **RLS Policies** - Database level
2. **Server-side Auth Checks** - API routes
3. **Middleware** - Session validation
4. **Input Validation** - Zod schemas
5. **Atomic Transactions** - Credit system

## 📊 Database Tables

### Core Tables
- `profiles` - User accounts
- `characters` - Fictional characters
- `conversations` - Chat sessions
- `messages` - Individual messages
- `wallet_ledger` - Transaction log

### Admin Tables
- `credit_packages` - Pricing tiers
- `topup_requests` - Payment records
- `reports` - Content reports
- `bans` - User bans

## 🚀 Performance Optimizations

- Server components by default
- Client components only when needed
- Database indexes on frequent queries
- Optimistic UI updates in chat
- Static page generation where possible
- Image optimization with Next.js

## 🧩 Extension Points

### Adding New Features

**New Character Types:**
- Add fields to `characters` table
- Update type in `types/supabase.ts`
- Modify `characterSchema` validation

**New Payment Methods:**
- Create new API route in `/api/payment/`
- Add to `payment.ts` validation
- Update wallet components

**New Admin Tools:**
- Add route in `/app/admin/`
- Add to admin layout navigation
- Create management components

---

This structure provides separation of concerns, type safety, and scalability for future enhancements.
