import { Database } from './supabase';

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Character = Database['public']['Tables']['characters']['Row'];
export type Conversation = Database['public']['Tables']['conversations']['Row'];
export type Message = Database['public']['Tables']['messages']['Row'];
export type WalletLedger = Database['public']['Tables']['wallet_ledger']['Row'];
export type CreditPackage = Database['public']['Tables']['credit_packages']['Row'];
export type TopupRequest = Database['public']['Tables']['topup_requests']['Row'];
export type Report = Database['public']['Tables']['reports']['Row'];
export type Ban = Database['public']['Tables']['bans']['Row'];

export type UserRole = 'user' | 'admin';
export type SenderType = 'user' | 'character';
export type TopupStatus = 'pending' | 'approved' | 'rejected';
export type ReportStatus = 'pending' | 'reviewed' | 'resolved';
export type BanStatus = 'active' | 'lifted';

export interface ConversationWithCharacter extends Conversation {
  character: Character;
  unread_count?: number;
}

export interface MessageWithSender extends Message {
  sender_name?: string;
  sender_avatar?: string;
}
