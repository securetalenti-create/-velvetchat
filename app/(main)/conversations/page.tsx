import { redirect } from 'next/navigation';
import { getProfile } from '@/lib/auth/session';
import { createClient } from '@/lib/supabase/server';
import { ConversationWithCharacter } from '@/types';
import { MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import User from '@/components/ui/User';

export default async function ConversationsPage() {
  const profile = await getProfile();

  if (!profile) {
    redirect('/auth/signin');
  }

  const supabase = await createClient();

  // Fetch conversations with character details
  const { data: conversations } = await supabase
    .from('conversations')
    .select(`
      *,
      character:characters(*)
    `)
    .eq('user_id', profile.id)
    .order('last_message_at', { ascending: false });

  return (
    <div className="py-12">
      <div className="container-custom max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Conversations</span>
          </h1>
          <p className="text-text-muted">Continue chatting with your favorite characters</p>
        </div>

        {/* Conversations List */}
        {conversations && conversations.length > 0 ? (
          <div className="space-y-3">
            {conversations.map((conversation: any) => (
              <Link
                key={conversation.id}
                href={`/chat/${conversation.character.id}`}
                className="card hover:border-accent/50 transition-all flex items-center space-x-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0">
                  {conversation.character.avatar_url ? (
                    <img
                      src={conversation.character.avatar_url}
                      alt={conversation.character.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="w-8 h-8 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg">{conversation.character.name}</h3>
                  {conversation.character.tagline && (
                    <p className="text-sm text-text-muted line-clamp-1">
                      {conversation.character.tagline}
                    </p>
                  )}
                  <p className="text-xs text-text-dark mt-1">
                    Last message {formatDistanceToNow(new Date(conversation.last_message_at), { addSuffix: true })}
                  </p>
                </div>
                <div className="text-text-dark">
                  <MessageCircle className="w-6 h-6" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 card">
            <div className="w-20 h-20 bg-background-lighter rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-10 h-10 text-text-dark" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No conversations yet</h3>
            <p className="text-text-muted mb-6">Start chatting with a character to see your conversations here</p>
            <Link href="/characters" className="btn btn-primary inline-block">
              Browse Characters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
