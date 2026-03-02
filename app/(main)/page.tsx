import Link from 'next/link';
import { MessageCircle, Shield, Zap, Heart, Star, Users } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Character } from '@/types';

export default async function HomePage() {
  const supabase = await createClient();
  
  // Fetch featured characters
  const { data: featuredCharacters } = await supabase
    .from('characters')
    .select('*')
    .eq('is_active', true)
    .order('total_conversations', { ascending: false })
    .limit(6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-background to-background opacity-50"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Connect with
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                {' '}Fictional Characters
              </span>
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Experience interactive digital entertainment through private conversations with your favorite fictional personalities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup" className="btn btn-primary text-lg px-8 py-4">
                Start Chatting
              </Link>
              <Link href="/characters" className="btn btn-secondary text-lg px-8 py-4">
                Browse Characters
              </Link>
            </div>
            <p className="text-sm text-text-dark">
              ✨ Entertainment only • No real-world services • 100% digital platform
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background-lighter">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why VelvetChat?</h2>
            <p className="text-text-muted text-lg">The premium platform for interactive digital entertainment</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Real-time Messaging</h3>
              <p className="text-text-muted">
                Enjoy seamless, real-time conversations with instant responses and engaging interactions.
              </p>
            </div>

            <div className="card text-center space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Safe & Secure</h3>
              <p className="text-text-muted">
                Your privacy matters. All conversations are encrypted and protected with enterprise-grade security.
              </p>
            </div>

            <div className="card text-center space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Flexible Credits</h3>
              <p className="text-text-muted">
                Pay only for what you use with our simple credit system. Top up anytime, chat at your pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Characters */}
      {featuredCharacters && featuredCharacters.length > 0 && (
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Featured Characters</h2>
              <p className="text-text-muted text-lg">Start conversations with popular personalities</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCharacters.map((character: Character) => (
                <Link
                  key={character.id}
                  href={`/characters/${character.slug}`}
                  className="card hover:border-accent/50 transition-all group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0">
                      {character.avatar_url ? (
                        <img
                          src={character.avatar_url}
                          alt={character.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <User className="w-8 h-8 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                        {character.name}
                      </h3>
                      {character.tagline && (
                        <p className="text-sm text-text-muted mb-2">{character.tagline}</p>
                      )}
                      <p className="text-sm text-text-dark line-clamp-2">
                        {character.description}
                      </p>
                      <div className="flex items-center justify-between mt-3 text-xs text-text-muted">
                        <span className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{character.total_conversations} chats</span>
                        </span>
                        <span className="text-accent font-semibold">{character.message_cost} credits/msg</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/characters" className="btn btn-primary">
                View All Characters
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="py-20 bg-background-lighter">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-text-muted text-lg">Get started in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-semibold">Create Account</h3>
              <p className="text-text-muted">
                Sign up for free and get started in seconds. No credit card required.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-semibold">Add Credits</h3>
              <p className="text-text-muted">
                Choose a credit package that suits your needs. Safe and secure payment.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-semibold">Start Chatting</h3>
              <p className="text-text-muted">
                Pick your favorite character and enjoy engaging conversations anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="card bg-gradient-to-br from-primary to-accent text-center space-y-6 py-12">
            <h2 className="text-4xl font-bold text-white">Ready to Start?</h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Join thousands of users enjoying premium interactive entertainment on VelvetChat.
            </p>
            <Link href="/auth/signup" className="btn bg-white text-primary hover:bg-white/90 inline-block">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
