import { redirect, notFound } from 'next/navigation';
import { getProfile } from '@/lib/auth/session';
import { createClient } from '@/lib/supabase/server';
import ChatInterface from '@/components/chat/ChatInterface';

export default async function ChatPage({ params }: { params: { characterId: string } }) {
  const profile = await getProfile();

  if (!profile) {
    redirect('/auth/signin');
  }

  if (profile.is_banned) {
    redirect('/banned');
  }

  const supabase = await createClient();

  // Fetch character
  const { data: character } = await supabase
    .from('characters')
    .select('*')
    .eq('id', params.characterId)
    .eq('is_active', true)
    .single();

  if (!character) {
    notFound();
  }

  // Get or create conversation
  const { data: conversationId, error: convError } = await supabase.rpc(
    'get_or_create_conversation',
    { p_character_id: params.characterId }
  );

  if (convError || !conversationId) {
    console.error('Error creating conversation:', convError);
    throw new Error('Failed to create conversation');
  }

  // Fetch existing messages
  const { data: messages } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true });

  return (
    <ChatInterface
      character={character}
      conversationId={conversationId}
      initialMessages={messages || []}
      userProfile={profile}
    />
  );
}
