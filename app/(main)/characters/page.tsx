import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Character } from '@/types';
import { Users, Zap } from 'lucide-react';
import User from '@/components/ui/User';

export default async function CharactersPage() {
  const supabase = await createClient();

  const { data: characters } = await supabase
    .from('characters')
    .select('*')
    .eq('is_active', true)
    .order('total_conversations', { ascending: false });

  return (
    <div className="py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Browse <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Characters</span>
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Discover and connect with engaging fictional personalities
          </p>
        </div>

        {/* Characters Grid */}
        {characters && characters.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {characters.map((character: Character) => (
              <Link
                key={character.id}
                href={`/characters/${character.slug}`}
                className="card hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all group"
              >
                <div className="space-y-4">
                  {/* Avatar and Name */}
                  <div className="flex items-start space-x-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0">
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
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-xl group-hover:text-accent transition-colors">
                        {character.name}
                      </h3>
                      {character.tagline && (
                        <p className="text-sm text-text-muted mt-1">{character.tagline}</p>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-text-muted line-clamp-3">{character.description}</p>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-text-dark/20">
                    <div className="flex items-center space-x-1 text-text-muted text-sm">
                      <Users className="w-4 h-4" />
                      <span>{character.total_conversations} chats</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Zap className="w-4 h-4 text-accent" />
                      <span className="text-accent font-semibold">{character.message_cost} credits/msg</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-background-lighter rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-text-dark" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No characters available</h3>
            <p className="text-text-muted">Check back soon for new characters!</p>
          </div>
        )}
      </div>
    </div>
  );
}
