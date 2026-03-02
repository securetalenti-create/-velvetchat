'use client';

import Link from 'next/link';
import { MessageCircle, Wallet, LogOut, User, Shield } from 'lucide-react';
import { Profile } from '@/types';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  profile?: Profile | null;
}

export default function Header({ profile }: HeaderProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-text-dark/20">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              VelvetChat
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center space-x-6">
            {profile ? (
              <>
                <Link
                  href="/characters"
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Characters
                </Link>
                <Link
                  href="/conversations"
                  className="text-text-muted hover:text-text transition-colors flex items-center space-x-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Messages</span>
                </Link>
                <Link
                  href="/wallet"
                  className="text-text-muted hover:text-text transition-colors flex items-center space-x-2"
                >
                  <Wallet className="w-4 h-4" />
                  <span className="font-semibold text-accent">{profile.credits_balance}</span>
                </Link>
                {profile.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="text-accent hover:text-accent-light transition-colors flex items-center space-x-1"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Admin</span>
                  </Link>
                )}
                <div className="flex items-center space-x-4 pl-4 border-l border-text-dark/20">
                  <Link
                    href="/profile"
                    className="text-text-muted hover:text-text transition-colors"
                  >
                    <User className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-text-muted hover:text-red-400 transition-colors"
                    aria-label="Sign out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/characters"
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Characters
                </Link>
                <Link
                  href="/auth/signin"
                  className="text-text-muted hover:text-text transition-colors"
                >
                  Sign In
                </Link>
                <Link href="/auth/signup" className="btn btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
