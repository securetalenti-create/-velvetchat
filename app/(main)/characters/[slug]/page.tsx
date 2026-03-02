import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getProfile } from '@/lib/auth/session';
import Link from 'next/link';
import { Users, Zap, MessageCircle, ArrowLeft } from 'lucide-react';
import User from '@/components/ui/User';

export default async function CharacterDetailPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient();
  const profile = await getProfile();

  // Fetch character
  const { data: character } = await supabase
    .from('characters')
    .select('*')
    .eq('slug', params.slug)
    .eq('is_active', true)
    .single();

  if (!character) {
    notFound();
  }

  // Check if user has enough credits
  const hasEnoughCredits = profile && profile.credits_balance >= character.message_cost;

  return (
    <div className="py-12">
      <div className="container-custom max-w-4xl">
        {/* Back Button */}
        <Link
          href="/characters"
          className="inline-flex items-center space-x-2 text-text-muted hover:text-text transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Characters</span>
        </Link>

        {/* Character Card */}
        <div className="card">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar */}
            <div className="w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
              {character.avatar_url ? (
                <img
                  src={character.avatar_url}
                  alt={character.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-16 h-16 text-white" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{character.name}</h1>
                {character.tagline && (
                  <p className="text-text-muted text-lg">{character.tagline}</p>
                )}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-2 text-text-muted">
                  <Users className="w-5 h-5" />
                  <span>{character.total_conversations} conversations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-accent" />
                  <span className="text-accent font-semibold">{character.message_cost} credits per message</span>
                </div>
              </div>

              {/* CTA */}
              {profile ? (
                <div className="pt-4">
                  {hasEnoughCredits ? (
                    <Link href={`/chat/${character.id}`} className="btn btn-primary inline-flex items-center space-x-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>Start Conversation</span>
                    </Link>
                  ) : (
                    <div className="space-y-3">
                      <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm">
                        Insufficient credits. You need at least {character.message_cost} credits to chat.
                      </div>
                      <Link href="/wallet" className="btn btn-primary inline-block">
                        Add Credits
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <div className="pt-4">
                  <Link href="/auth/signup" className="btn btn-primary inline-block">
                    Sign Up to Start Chatting
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mt-8 pt-8 border-t border-text-dark/20 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-3">About</h2>
              <p className="text-text-muted leading-relaxed">{character.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">Personality</h2>
              <p className="text-text-muted leading-relaxed whitespace-pre-line">
                {character.personality_story}
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-background-lighter rounded-lg text-sm text-text-dark text-center">
          This is a fictional character for entertainment purposes only. All conversations are digital and no real-world services are provided.
        </div>
      </div>
    </div>
  );
}
