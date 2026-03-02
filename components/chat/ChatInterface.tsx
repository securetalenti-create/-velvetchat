'use client';

import { useState, useEffect, useRef } from 'react';
import { Character, Message, Profile } from '@/types';
import { createClient } from '@/lib/supabase/client';
import { ArrowLeft, Send, Loader2, AlertCircle, Wallet } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import User from '@/components/ui/User';

interface ChatInterfaceProps {
  character: Character;
  conversationId: string;
  initialMessages: Message[];
  userProfile: Profile;
}

export default function ChatInterface({
  character,
  conversationId,
  initialMessages,
  userProfile: initialProfile,
}: ChatInterfaceProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState(initialProfile);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Subscribe to new messages
  useEffect(() => {
    const channel = supabase
      .channel(`conversation:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const newMessage = payload.new as Message;
          setMessages((prev) => [...prev, newMessage]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId, supabase]);

  // Refresh user profile to get updated balance
  const refreshProfile = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userProfile.id)
      .single();

    if (data) {
      setUserProfile(data);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim() || sending) return;

    // Check if user has enough credits
    if (userProfile.credits_balance < character.message_cost) {
      setError(`Insufficient credits. You need ${character.message_cost} credits to send a message.`);
      return;
    }

    setSending(true);
    setError(null);

    try {
      const { data, error: sendError } = await supabase.rpc('send_user_message', {
        p_conversation_id: conversationId,
        p_content: inputValue.trim(),
        p_character_id: character.id,
      });

      if (sendError) throw sendError;

      if (!data.success) {
        throw new Error(data.error || 'Failed to send message');
      }

      // Clear input and refresh profile
      setInputValue('');
      await refreshProfile();
    } catch (err: any) {
      console.error('Send message error:', err);
      setError(err.message || 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="bg-background-card border-b border-text-dark/20 px-4 py-3">
        <div className="container-custom flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href="/conversations"
              className="text-text-muted hover:text-text transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0">
              {character.avatar_url ? (
                <img
                  src={character.avatar_url}
                  alt={character.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-5 h-5 text-white" />
              )}
            </div>
            <div>
              <h2 className="font-semibold text-text">{character.name}</h2>
              <p className="text-xs text-text-muted">{character.message_cost} credits/msg</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Wallet className="w-4 h-4 text-text-muted" />
            <span className="font-semibold text-accent">{userProfile.credits_balance}</span>
            <Link href="/wallet" className="text-xs text-accent hover:underline ml-2">
              Add credits
            </Link>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-background">
        <div className="container-custom max-w-4xl py-6 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4">
                {character.avatar_url ? (
                  <img
                    src={character.avatar_url}
                    alt={character.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-10 h-10 text-white" />
                )}
              </div>
              <h3 className="text-xl font-semibold mb-2">Start a conversation with {character.name}</h3>
              <p className="text-text-muted">Send your first message to begin chatting</p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender_type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    message.sender_type === 'user'
                      ? 'bg-accent text-white'
                      : 'bg-background-card text-text'
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender_type === 'user' ? 'text-white/70' : 'text-text-muted'
                    }`}
                  >
                    {formatDistanceToNow(new Date(message.created_at), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-background-card border-t border-text-dark/20 px-4 py-4">
        <div className="container-custom max-w-4xl">
          {error && (
            <div className="mb-3 bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm flex items-start space-x-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="input flex-1"
              disabled={sending}
              maxLength={1000}
            />
            <button
              type="submit"
              disabled={sending || !inputValue.trim() || userProfile.credits_balance < character.message_cost}
              className="btn btn-primary flex items-center space-x-2"
            >
              {sending ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span className="hidden sm:inline">Send</span>
                </>
              )}
            </button>
          </form>
          <p className="text-xs text-text-muted mt-2 text-center">
            {userProfile.credits_balance < character.message_cost
              ? 'Insufficient credits. Please top up to continue chatting.'
              : `Each message costs ${character.message_cost} credits`}
          </p>
        </div>
      </div>
    </div>
  );
}
