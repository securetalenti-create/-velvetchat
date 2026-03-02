import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth/session';
import Link from 'next/link';
import { Shield, Users, MessageCircle, Wallet, CreditCard, Flag, Ban } from 'lucide-react';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    await requireAdmin();
  } catch {
    redirect('/');
  }

  const navItems = [
    { href: '/admin', label: 'Overview', icon: Shield },
    { href: '/admin/characters', label: 'Characters', icon: MessageCircle },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/topups', label: 'Top-up Requests', icon: CreditCard },
    { href: '/admin/packages', label: 'Credit Packages', icon: Wallet },
    { href: '/admin/reports', label: 'Reports', icon: Flag },
    { href: '/admin/bans', label: 'Bans', icon: Ban },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-primary border-b border-accent/30">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-sm text-white/70">VelvetChat Management</p>
              </div>
            </div>
            <Link href="/" className="text-white/70 hover:text-white text-sm">
              ← Back to Site
            </Link>
          </div>
        </div>
      </header>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-background-card transition-colors text-text-muted hover:text-text"
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
