-- Function to send a message and deduct credits atomically
CREATE OR REPLACE FUNCTION send_user_message(
    p_conversation_id UUID,
    p_content TEXT,
    p_character_id UUID
)
RETURNS JSON AS $$
DECLARE
    v_user_id UUID;
    v_message_cost INTEGER;
    v_current_balance INTEGER;
    v_new_balance INTEGER;
    v_message_id UUID;
BEGIN
    -- Get user_id from conversation
    SELECT user_id INTO v_user_id
    FROM conversations
    WHERE id = p_conversation_id;

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Conversation not found';
    END IF;

    -- Check if user is the owner of the conversation
    IF v_user_id != auth.uid() THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    -- Check if user is banned
    IF is_user_banned(v_user_id) THEN
        RAISE EXCEPTION 'User is banned';
    END IF;

    -- Get character message cost
    SELECT message_cost INTO v_message_cost
    FROM characters
    WHERE id = p_character_id AND is_active = true;

    IF v_message_cost IS NULL THEN
        RAISE EXCEPTION 'Character not found or inactive';
    END IF;

    -- Get current balance
    SELECT credits_balance INTO v_current_balance
    FROM profiles
    WHERE id = v_user_id
    FOR UPDATE; -- Lock the row

    -- Check sufficient balance
    IF v_current_balance < v_message_cost THEN
        RAISE EXCEPTION 'Insufficient credits. Required: %, Available: %', v_message_cost, v_current_balance;
    END IF;

    -- Calculate new balance
    v_new_balance := v_current_balance - v_message_cost;

    -- Deduct credits
    UPDATE profiles
    SET credits_balance = v_new_balance
    WHERE id = v_user_id;

    -- Insert message
    INSERT INTO messages (conversation_id, sender_type, content, credits_charged)
    VALUES (p_conversation_id, 'user', p_content, v_message_cost)
    RETURNING id INTO v_message_id;

    -- Update conversation last_message_at
    UPDATE conversations
    SET last_message_at = NOW()
    WHERE id = p_conversation_id;

    -- Record transaction in wallet ledger
    INSERT INTO wallet_ledger (user_id, transaction_type, amount, balance_after, description, reference_id)
    VALUES (
        v_user_id,
        'debit',
        v_message_cost,
        v_new_balance,
        'Message to character',
        v_message_id::TEXT
    );

    -- Return success response
    RETURN json_build_object(
        'success', true,
        'message_id', v_message_id,
        'credits_charged', v_message_cost,
        'new_balance', v_new_balance
    );

EXCEPTION
    WHEN OTHERS THEN
        RETURN json_build_object(
            'success', false,
            'error', SQLERRM
        );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get or create conversation
CREATE OR REPLACE FUNCTION get_or_create_conversation(
    p_character_id UUID
)
RETURNS UUID AS $$
DECLARE
    v_conversation_id UUID;
    v_user_id UUID;
BEGIN
    v_user_id := auth.uid();

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Not authenticated';
    END IF;

    -- Check if user is banned
    IF is_user_banned(v_user_id) THEN
        RAISE EXCEPTION 'User is banned';
    END IF;

    -- Try to get existing conversation
    SELECT id INTO v_conversation_id
    FROM conversations
    WHERE user_id = v_user_id
    AND character_id = p_character_id;

    -- If not found, create new conversation
    IF v_conversation_id IS NULL THEN
        INSERT INTO conversations (user_id, character_id)
        VALUES (v_user_id, p_character_id)
        RETURNING id INTO v_conversation_id;

        -- Increment character conversation count
        UPDATE characters
        SET total_conversations = total_conversations + 1
        WHERE id = p_character_id;
    END IF;

    RETURN v_conversation_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to add credits (admin or payment verification)
CREATE OR REPLACE FUNCTION add_credits(
    p_user_id UUID,
    p_amount INTEGER,
    p_description TEXT,
    p_reference_id TEXT DEFAULT NULL
)
RETURNS JSON AS $$
DECLARE
    v_current_balance INTEGER;
    v_new_balance INTEGER;
BEGIN
    -- Only admins can call this function
    IF NOT is_admin() THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    -- Get current balance
    SELECT credits_balance INTO v_current_balance
    FROM profiles
    WHERE id = p_user_id
    FOR UPDATE;

    IF v_current_balance IS NULL THEN
        RAISE EXCEPTION 'User not found';
    END IF;

    -- Calculate new balance
    v_new_balance := v_current_balance + p_amount;

    -- Update balance
    UPDATE profiles
    SET credits_balance = v_new_balance
    WHERE id = p_user_id;

    -- Record transaction
    INSERT INTO wallet_ledger (user_id, transaction_type, amount, balance_after, description, reference_id)
    VALUES (p_user_id, 'credit', p_amount, v_new_balance, p_description, p_reference_id);

    RETURN json_build_object(
        'success', true,
        'new_balance', v_new_balance
    );

EXCEPTION
    WHEN OTHERS THEN
        RETURN json_build_object(
            'success', false,
            'error', SQLERRM
        );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to approve topup request
CREATE OR REPLACE FUNCTION approve_topup_request(
    p_request_id UUID,
    p_admin_notes TEXT DEFAULT NULL
)
RETURNS JSON AS $$
DECLARE
    v_user_id UUID;
    v_credits INTEGER;
    v_status topup_status;
    v_payment_ref TEXT;
BEGIN
    -- Only admins can call this
    IF NOT is_admin() THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    -- Get request details
    SELECT user_id, credits, status, payment_reference
    INTO v_user_id, v_credits, v_status, v_payment_ref
    FROM topup_requests
    WHERE id = p_request_id;

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Request not found';
    END IF;

    IF v_status != 'pending' THEN
        RAISE EXCEPTION 'Request already processed';
    END IF;

    -- Update request status
    UPDATE topup_requests
    SET 
        status = 'approved',
        approved_by = auth.uid(),
        approved_at = NOW(),
        admin_notes = p_admin_notes
    WHERE id = p_request_id;

    -- Add credits
    PERFORM add_credits(
        v_user_id,
        v_credits,
        'Credit top-up approved',
        v_payment_ref
    );

    RETURN json_build_object(
        'success', true,
        'message', 'Top-up request approved and credits added'
    );

EXCEPTION
    WHEN OTHERS THEN
        RETURN json_build_object(
            'success', false,
            'error', SQLERRM
        );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to ban user
CREATE OR REPLACE FUNCTION ban_user(
    p_user_id UUID,
    p_reason TEXT
)
RETURNS JSON AS $$
BEGIN
    -- Only admins can ban
    IF NOT is_admin() THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    -- Update profile
    UPDATE profiles
    SET is_banned = true
    WHERE id = p_user_id;

    -- Create ban record
    INSERT INTO bans (user_id, banned_by, reason)
    VALUES (p_user_id, auth.uid(), p_reason);

    RETURN json_build_object(
        'success', true,
        'message', 'User banned successfully'
    );

EXCEPTION
    WHEN OTHERS THEN
        RETURN json_build_object(
            'success', false,
            'error', SQLERRM
        );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to unban user
CREATE OR REPLACE FUNCTION unban_user(
    p_user_id UUID
)
RETURNS JSON AS $$
BEGIN
    -- Only admins can unban
    IF NOT is_admin() THEN
        RAISE EXCEPTION 'Unauthorized';
    END IF;

    -- Update profile
    UPDATE profiles
    SET is_banned = false
    WHERE id = p_user_id;

    -- Update active bans
    UPDATE bans
    SET 
        status = 'lifted',
        lifted_by = auth.uid(),
        lifted_at = NOW()
    WHERE user_id = p_user_id
    AND status = 'active';

    RETURN json_build_object(
        'success', true,
        'message', 'User unbanned successfully'
    );

EXCEPTION
    WHEN OTHERS THEN
        RETURN json_build_object(
            'success', false,
            'error', SQLERRM
        );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
