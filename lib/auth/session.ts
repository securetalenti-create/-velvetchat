import { createClient } from '@/lib/supabase/server';
import { Profile } from '@/types';
import { cache } from 'react';

export const getSession = cache(async () => {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session;
});

export const getUser = cache(async () => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
});

export const getProfile = cache(async (): Promise<Profile | null> => {
  const supabase = await createClient();
  const user = await getUser();
  
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile;
});

export const requireAuth = async () => {
  const user = await getUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
};

export const requireAdmin = async () => {
  const profile = await getProfile();
  if (!profile || profile.role !== 'admin') {
    throw new Error('Unauthorized - Admin access required');
  }
  return profile;
};
