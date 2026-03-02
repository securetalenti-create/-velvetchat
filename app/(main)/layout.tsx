import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getProfile } from '@/lib/auth/session';

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getProfile();

  return (
    <div className="min-h-screen flex flex-col">
      <Header profile={profile} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
