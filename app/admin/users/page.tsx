import { createClient } from '@/lib/supabase/server';
import { Shield, User as UserIcon } from 'lucide-react';
import BanUserButton from '@/components/admin/BanUserButton';
import UnbanUserButton from '@/components/admin/UnbanUserButton';

export default async function AdminUsersPage() {
  const supabase = await createClient();

  const { data: users } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Users</h2>
        <p className="text-text-muted">Manage platform users</p>
      </div>

      {users && users.length > 0 ? (
        <div className="space-y-3">
          {users.map((user) => (
            <div key={user.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{user.email}</h3>
                      {user.role === 'admin' && (
                        <span className="bg-accent/10 text-accent text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                          <Shield className="w-3 h-3" />
                          <span>Admin</span>
                        </span>
                      )}
                      {user.is_banned && (
                        <span className="bg-red-500/10 text-red-500 text-xs px-2 py-1 rounded-full">
                          Banned
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-text-muted">{user.full_name || 'No name'}</p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-text-dark">
                      <span>Credits: {user.credits_balance}</span>
                      <span>•</span>
                      <span>Joined: {new Date(user.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div>
                  {user.role !== 'admin' && (
                    user.is_banned ? (
                      <UnbanUserButton userId={user.id} />
                    ) : (
                      <BanUserButton userId={user.id} userEmail={user.email} />
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-text-muted">No users found</p>
        </div>
      )}
    </div>
  );
}
