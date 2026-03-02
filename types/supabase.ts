export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: 'user' | 'admin'
          credits_balance: number
          avatar_url: string | null
          is_banned: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role?: 'user' | 'admin'
          credits_balance?: number
          avatar_url?: string | null
          is_banned?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: 'user' | 'admin'
          credits_balance?: number
          avatar_url?: string | null
          is_banned?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      characters: {
        Row: {
          id: string
          slug: string
          name: string
          avatar_url: string | null
          tagline: string | null
          description: string
          personality_story: string
          message_cost: number
          is_active: boolean
          total_conversations: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          name: string
          avatar_url?: string | null
          tagline?: string | null
          description: string
          personality_story: string
          message_cost?: number
          is_active?: boolean
          total_conversations?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          name?: string
          avatar_url?: string | null
          tagline?: string | null
          description?: string
          personality_story?: string
          message_cost?: number
          is_active?: boolean
          total_conversations?: number
          created_at?: string
          updated_at?: string
        }
      }
      conversations: {
        Row: {
          id: string
          user_id: string
          character_id: string
          last_message_at: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          character_id: string
          last_message_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          character_id?: string
          last_message_at?: string
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender_type: 'user' | 'character'
          content: string
          credits_charged: number
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          sender_type: 'user' | 'character'
          content: string
          credits_charged?: number
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          conversation_id?: string
          sender_type?: 'user' | 'character'
          content?: string
          credits_charged?: number
          is_read?: boolean
          created_at?: string
        }
      }
      wallet_ledger: {
        Row: {
          id: string
          user_id: string
          transaction_type: 'credit' | 'debit' | 'refund'
          amount: number
          balance_after: number
          description: string
          reference_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          transaction_type: 'credit' | 'debit' | 'refund'
          amount: number
          balance_after: number
          description: string
          reference_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          transaction_type?: 'credit' | 'debit' | 'refund'
          amount?: number
          balance_after?: number
          description?: string
          reference_id?: string | null
          created_at?: string
        }
      }
      credit_packages: {
        Row: {
          id: string
          credits: number
          price_ngn: number
          is_active: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          credits: number
          price_ngn: number
          is_active?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          credits?: number
          price_ngn?: number
          is_active?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      topup_requests: {
        Row: {
          id: string
          user_id: string
          package_id: string | null
          credits: number
          amount_ngn: number
          payment_reference: string | null
          payment_method: string | null
          status: 'pending' | 'approved' | 'rejected'
          proof_url: string | null
          admin_notes: string | null
          approved_by: string | null
          approved_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          package_id?: string | null
          credits: number
          amount_ngn: number
          payment_reference?: string | null
          payment_method?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          proof_url?: string | null
          admin_notes?: string | null
          approved_by?: string | null
          approved_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          package_id?: string | null
          credits?: number
          amount_ngn?: number
          payment_reference?: string | null
          payment_method?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          proof_url?: string | null
          admin_notes?: string | null
          approved_by?: string | null
          approved_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      reports: {
        Row: {
          id: string
          reporter_id: string
          message_id: string | null
          character_id: string | null
          reason: string
          details: string | null
          status: 'pending' | 'reviewed' | 'resolved'
          reviewed_by: string | null
          reviewed_at: string | null
          admin_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          reporter_id: string
          message_id?: string | null
          character_id?: string | null
          reason: string
          details?: string | null
          status?: 'pending' | 'reviewed' | 'resolved'
          reviewed_by?: string | null
          reviewed_at?: string | null
          admin_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          reporter_id?: string
          message_id?: string | null
          character_id?: string | null
          reason?: string
          details?: string | null
          status?: 'pending' | 'reviewed' | 'resolved'
          reviewed_by?: string | null
          reviewed_at?: string | null
          admin_notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      bans: {
        Row: {
          id: string
          user_id: string
          banned_by: string
          reason: string
          status: 'active' | 'lifted'
          lifted_by: string | null
          lifted_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          banned_by: string
          reason: string
          status?: 'active' | 'lifted'
          lifted_by?: string | null
          lifted_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          banned_by?: string
          reason?: string
          status?: 'active' | 'lifted'
          lifted_by?: string | null
          lifted_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Functions: {
      is_admin: {
        Args: Record<string, never>
        Returns: boolean
      }
      is_user_banned: {
        Args: { user_uuid: string }
        Returns: boolean
      }
      send_user_message: {
        Args: {
          p_conversation_id: string
          p_content: string
          p_character_id: string
        }
        Returns: Json
      }
      get_or_create_conversation: {
        Args: {
          p_character_id: string
        }
        Returns: string
      }
      add_credits: {
        Args: {
          p_user_id: string
          p_amount: number
          p_description: string
          p_reference_id?: string
        }
        Returns: Json
      }
      approve_topup_request: {
        Args: {
          p_request_id: string
          p_admin_notes?: string
        }
        Returns: Json
      }
      ban_user: {
        Args: {
          p_user_id: string
          p_reason: string
        }
        Returns: Json
      }
      unban_user: {
        Args: {
          p_user_id: string
        }
        Returns: Json
      }
    }
  }
}
