-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE topup_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE bans ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM profiles
        WHERE id = auth.uid()
        AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function to check if user is banned
CREATE OR REPLACE FUNCTION is_user_banned(user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM profiles
        WHERE id = user_uuid
        AND is_banned = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- PROFILES POLICIES
-- ============================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
    ON profiles FOR SELECT
    USING (is_admin());

-- Users can update their own profile (limited fields)
CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (
        auth.uid() = id
        AND role = (SELECT role FROM profiles WHERE id = auth.uid())
        AND is_banned = (SELECT is_banned FROM profiles WHERE id = auth.uid())
    );

-- Admins can update any profile
CREATE POLICY "Admins can update all profiles"
    ON profiles FOR UPDATE
    USING (is_admin());

-- ============================================
-- CHARACTERS POLICIES
-- ============================================

-- Everyone can view active characters
CREATE POLICY "Anyone can view active characters"
    ON characters FOR SELECT
    USING (is_active = true OR is_admin());

-- Only admins can insert characters
CREATE POLICY "Admins can insert characters"
    ON characters FOR INSERT
    WITH CHECK (is_admin());

-- Only admins can update characters
CREATE POLICY "Admins can update characters"
    ON characters FOR UPDATE
    USING (is_admin());

-- Only admins can delete characters
CREATE POLICY "Admins can delete characters"
    ON characters FOR DELETE
    USING (is_admin());

-- ============================================
-- CONVERSATIONS POLICIES
-- ============================================

-- Users can view their own conversations
CREATE POLICY "Users can view own conversations"
    ON conversations FOR SELECT
    USING (auth.uid() = user_id AND NOT is_user_banned(auth.uid()));

-- Admins can view all conversations
CREATE POLICY "Admins can view all conversations"
    ON conversations FOR SELECT
    USING (is_admin());

-- Users can create conversations (non-banned)
CREATE POLICY "Users can create conversations"
    ON conversations FOR INSERT
    WITH CHECK (
        auth.uid() = user_id
        AND NOT is_user_banned(auth.uid())
    );

-- Users can update their own conversations
CREATE POLICY "Users can update own conversations"
    ON conversations FOR UPDATE
    USING (auth.uid() = user_id AND NOT is_user_banned(auth.uid()));

-- ============================================
-- MESSAGES POLICIES
-- ============================================

-- Users can view messages in their conversations
CREATE POLICY "Users can view own messages"
    ON messages FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND conversations.user_id = auth.uid()
        )
        AND NOT is_user_banned(auth.uid())
    );

-- Admins can view all messages
CREATE POLICY "Admins can view all messages"
    ON messages FOR SELECT
    USING (is_admin());

-- Users can insert messages in their conversations (handled by function)
CREATE POLICY "Users can insert messages"
    ON messages FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND conversations.user_id = auth.uid()
        )
        AND NOT is_user_banned(auth.uid())
    );

-- Admins can insert messages (for character responses)
CREATE POLICY "Admins can insert messages"
    ON messages FOR INSERT
    WITH CHECK (is_admin());

-- Users can update read status on messages
CREATE POLICY "Users can update message read status"
    ON messages FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM conversations
            WHERE conversations.id = messages.conversation_id
            AND conversations.user_id = auth.uid()
        )
    );

-- ============================================
-- WALLET LEDGER POLICIES
-- ============================================

-- Users can view their own transactions
CREATE POLICY "Users can view own transactions"
    ON wallet_ledger FOR SELECT
    USING (auth.uid() = user_id);

-- Admins can view all transactions
CREATE POLICY "Admins can view all transactions"
    ON wallet_ledger FOR SELECT
    USING (is_admin());

-- Only system/admin can insert transactions
CREATE POLICY "Admins can insert transactions"
    ON wallet_ledger FOR INSERT
    WITH CHECK (is_admin());

-- ============================================
-- CREDIT PACKAGES POLICIES
-- ============================================

-- Everyone can view active packages
CREATE POLICY "Anyone can view active packages"
    ON credit_packages FOR SELECT
    USING (is_active = true OR is_admin());

-- Only admins can manage packages
CREATE POLICY "Admins can manage packages"
    ON credit_packages FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());

-- ============================================
-- TOPUP REQUESTS POLICIES
-- ============================================

-- Users can view their own requests
CREATE POLICY "Users can view own topup requests"
    ON topup_requests FOR SELECT
    USING (auth.uid() = user_id);

-- Admins can view all requests
CREATE POLICY "Admins can view all topup requests"
    ON topup_requests FOR SELECT
    USING (is_admin());

-- Users can create topup requests
CREATE POLICY "Users can create topup requests"
    ON topup_requests FOR INSERT
    WITH CHECK (auth.uid() = user_id AND NOT is_user_banned(auth.uid()));

-- Only admins can update topup requests
CREATE POLICY "Admins can update topup requests"
    ON topup_requests FOR UPDATE
    USING (is_admin());

-- ============================================
-- REPORTS POLICIES
-- ============================================

-- Users can view their own reports
CREATE POLICY "Users can view own reports"
    ON reports FOR SELECT
    USING (auth.uid() = reporter_id);

-- Admins can view all reports
CREATE POLICY "Admins can view all reports"
    ON reports FOR SELECT
    USING (is_admin());

-- Users can create reports
CREATE POLICY "Users can create reports"
    ON reports FOR INSERT
    WITH CHECK (auth.uid() = reporter_id AND NOT is_user_banned(auth.uid()));

-- Only admins can update reports
CREATE POLICY "Admins can update reports"
    ON reports FOR UPDATE
    USING (is_admin());

-- ============================================
-- BANS POLICIES
-- ============================================

-- Users can view their own bans
CREATE POLICY "Users can view own bans"
    ON bans FOR SELECT
    USING (auth.uid() = user_id);

-- Admins can view all bans
CREATE POLICY "Admins can view all bans"
    ON bans FOR SELECT
    USING (is_admin());

-- Only admins can manage bans
CREATE POLICY "Admins can manage bans"
    ON bans FOR ALL
    USING (is_admin())
    WITH CHECK (is_admin());
