import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, Edit, Eye, EyeOff } from 'lucide-react';
import User from '@/components/ui/User';

export default async function AdminCharactersPage() {
  const supabase = await createClient();

  const { data: characters } = await supabase
    .from('characters')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Characters</h2>
          <p className="text-text-muted">Manage platform characters</p>
        </div>
        <Link href="/admin/characters/create" className="btn btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create Character</span>
        </Link>
      </div>

      {characters && characters.length > 0 ? (
        <div className="space-y-3">
          {characters.map((character) => (
            <div key={character.id} className="card flex items-center justify-between">
              <div className="flex items-center space-x-4">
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
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-lg">{character.name}</h3>
                    {character.is_active ? (
                      <span className="bg-green-500/10 text-green-500 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="bg-red-500/10 text-red-500 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <EyeOff className="w-3 h-3" />
                        <span>Inactive</span>
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-muted line-clamp-1">{character.description}</p>
                  <div className="flex items-center space-x-4 mt-1 text-xs text-text-dark">
                    <span>Slug: {character.slug}</span>
                    <span>•</span>
                    <span>{character.message_cost} credits/msg</span>
                    <span>•</span>
                    <span>{character.total_conversations} conversations</span>
                  </div>
                </div>
              </div>
              <Link
                href={`/admin/characters/${character.id}/edit`}
                className="btn btn-secondary flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit</span>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-text-muted mb-4">No characters created yet</p>
          <Link href="/admin/characters/create" className="btn btn-primary inline-block">
            Create First Character
          </Link>
        </div>
      )}
    </div>
  );
}
