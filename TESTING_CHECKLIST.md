# VelvetChat Testing Checklist

Use this checklist to verify all features are working correctly before launch.

## 🔐 Authentication & Authorization

### User Registration
- [ ] Sign up with valid email/password works
- [ ] Validation errors show for invalid inputs
- [ ] Password requirements enforced (8+ chars, uppercase, lowercase, number)
- [ ] Profile automatically created in database
- [ ] Default credits_balance is 0
- [ ] User redirected to characters page after signup

### User Login
- [ ] Sign in with correct credentials works
- [ ] Error shown for incorrect password
- [ ] Error shown for non-existent email
- [ ] User redirected to characters page after login
- [ ] Session persists on page refresh

### Authorization
- [ ] Non-logged-in users can view landing and character pages
- [ ] Non-logged-in users redirected to signin when accessing protected routes
- [ ] Admin users see "Admin" link in header
- [ ] Non-admin users cannot access /admin routes
- [ ] Banned users redirected to /banned page

## 👤 User Features

### Character Browsing
- [ ] Characters page shows all active characters
- [ ] Inactive characters hidden from regular users
- [ ] Character cards show name, tagline, description
- [ ] Character cards show message cost and conversation count
- [ ] Clicking character navigates to detail page

### Character Detail
- [ ] Character profile shows all information
- [ ] "Start Conversation" button visible for logged-in users
- [ ] "Sign Up" CTA shown for non-logged-in users
- [ ] Warning shown when user has insufficient credits
- [ ] "Add Credits" link works

### Wallet & Credits
- [ ] Current balance displayed correctly
- [ ] Credit packages load and display
- [ ] Purchase button initiates Paystack payment
- [ ] Payment flow redirects to Paystack
- [ ] Successful payment redirects back to verify page
- [ ] Credits added to balance after verification
- [ ] Transaction recorded in wallet_ledger
- [ ] Transaction history shows all credit/debit entries
- [ ] Failed payments handled gracefully

### Chat System
- [ ] Conversation created when clicking "Start Conversation"
- [ ] Chat interface loads correctly
- [ ] Previous messages load from database
- [ ] Sending message deducts credits
- [ ] Message appears in chat after sending
- [ ] Character responses appear (if implemented)
- [ ] Real-time updates work (new messages appear without refresh)
- [ ] Insufficient credits error shown when balance too low
- [ ] Credit balance updates in real-time after sending
- [ ] Message history persists

### Conversations
- [ ] Conversations page lists all user's conversations
- [ ] Conversations ordered by most recent
- [ ] Clicking conversation opens chat
- [ ] Empty state shown when no conversations

## 👨‍💼 Admin Features

### Admin Dashboard
- [ ] Dashboard shows accurate statistics
- [ ] Total users count correct
- [ ] Active/total characters shown
- [ ] Pending topups count correct
- [ ] Pending reports count correct
- [ ] Recent activity widgets populated

### Character Management
- [ ] Characters list shows all characters (active & inactive)
- [ ] Create character form validates inputs
- [ ] Slug must be unique and lowercase
- [ ] New character saved to database
- [ ] Edit character loads existing data
- [ ] Character updates save correctly
- [ ] Active/inactive toggle works
- [ ] Character deletion works (if implemented)

### User Management
- [ ] Users list shows all registered users
- [ ] Admin badge shown for admin users
- [ ] Ban button works for regular users
- [ ] Ban reason prompt appears
- [ ] Banned users cannot access platform
- [ ] Unban button appears for banned users
- [ ] Unban functionality works
- [ ] Cannot ban/unban other admins

### Credit Package Management
- [ ] Packages list shows all packages
- [ ] Create new package works
- [ ] Edit existing package works
- [ ] Display order controls sorting
- [ ] Inactive packages hidden from users
- [ ] Active packages visible to users

### Top-up Request Management
- [ ] Pending requests shown separately
- [ ] Approve button adds credits to user
- [ ] Wallet ledger entry created on approval
- [ ] Request status updated to "approved"
- [ ] Reject button updates status
- [ ] Admin notes saved correctly
- [ ] Processed requests moved to history

### Reports Management (if implemented)
- [ ] Reports list shows all reports
- [ ] Pending reports highlighted
- [ ] Review/resolve actions work
- [ ] Admin notes saved

## 🔒 Security Testing

### Row Level Security (RLS)
- [ ] Users can only see their own profile
- [ ] Users can only see their own conversations
- [ ] Users can only see messages in their conversations
- [ ] Users can only see their own wallet transactions
- [ ] Admin can see all data
- [ ] Users cannot modify other users' data

### Credit System Security
- [ ] Credits deducted atomically (no race conditions)
- [ ] Cannot send message with insufficient credits
- [ ] Balance cannot go negative
- [ ] Transaction ledger always consistent
- [ ] Payment verification prevents double-crediting

### Input Validation
- [ ] All forms validate on client and server
- [ ] SQL injection prevented (using Supabase client)
- [ ] XSS prevented (React escapes by default)
- [ ] Character creation validates all fields
- [ ] Message length limited to 1000 characters

## 📱 User Experience

### Responsive Design
- [ ] Homepage responsive on mobile
- [ ] Character pages responsive
- [ ] Chat interface usable on mobile
- [ ] Admin dashboard usable on tablet
- [ ] Forms work on all screen sizes
- [ ] Navigation menu works on mobile

### Performance
- [ ] Pages load within 2 seconds
- [ ] Images load efficiently
- [ ] No console errors on any page
- [ ] Database queries optimized
- [ ] Real-time connections stable

### Error Handling
- [ ] Network errors shown to user
- [ ] Payment failures handled gracefully
- [ ] Database errors don't crash app
- [ ] 404 page works for invalid routes
- [ ] Helpful error messages shown

## 📄 Legal & Compliance

### Legal Pages
- [ ] Terms of Service page loads
- [ ] Privacy Policy page loads
- [ ] Content Policy page loads
- [ ] Entertainment disclaimer clearly stated
- [ ] All policies mention "entertainment only"
- [ ] Footer links work

### User Communication
- [ ] Platform clearly states it's for entertainment
- [ ] No misleading claims about real services
- [ ] Character profiles state they're fictional
- [ ] Disclaimers visible throughout platform

## 🔄 Edge Cases

### Payment Edge Cases
- [ ] Cancelled payment handled correctly
- [ ] Duplicate payment reference prevented
- [ ] Payment webhook failures logged
- [ ] Partial payment scenarios handled

### Chat Edge Cases
- [ ] Empty message cannot be sent
- [ ] Very long messages truncated/rejected
- [ ] Rapid message sending handled
- [ ] Conversation with deleted character handled

### Admin Edge Cases
- [ ] Cannot create character with duplicate slug
- [ ] Cannot delete last admin (if restriction exists)
- [ ] Cannot ban self
- [ ] Bulk operations work correctly

## 🚀 Pre-Launch Final Checks

### Configuration
- [ ] All environment variables set correctly
- [ ] Paystack keys correct for environment (test/live)
- [ ] Supabase connection stable
- [ ] App URL configured correctly
- [ ] Admin account secured with strong password

### Data
- [ ] At least 5 diverse characters created
- [ ] Character descriptions compelling
- [ ] Credit packages priced appropriately
- [ ] Sample conversations tested

### Monitoring
- [ ] Error logging enabled
- [ ] Performance monitoring active
- [ ] Payment webhook logging setup
- [ ] Database backups enabled

---

## ✅ Sign-Off

- [ ] **Developer**: All technical features working
- [ ] **QA/Testing**: All test cases passed
- [ ] **Product Owner**: User experience approved
- [ ] **Legal**: Terms and policies reviewed
- [ ] **Security**: Security audit passed
- [ ] **Payment**: Payment flow verified

**Ready for Launch**: YES / NO

**Launch Date**: _______________

**Signed**: _______________
