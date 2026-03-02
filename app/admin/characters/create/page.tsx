'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { characterSchema, CharacterInput } from '@/lib/validations/character';
import { createClient } from '@/lib/supabase/client';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateCharacterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CharacterInput>({
    resolver: zodResolver(characterSchema),
    defaultValues: {
      messageCost: 5,
      isActive: true,
    },
  });

  const onSubmit = async (data: CharacterInput) => {
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: insertError } = await supabase.from('characters').insert({
        name: data.name,
        slug: data.slug,
        tagline: data.tagline || null,
        description: data.description,
        personality_story: data.personalityStory,
        message_cost: data.messageCost,
        is_active: data.isActive,
      });

      if (insertError) throw insertError;

      router.push('/admin/characters');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to create character');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Link
        href="/admin/characters"
        className="inline-flex items-center space-x-2 text-text-muted hover:text-text"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Characters</span>
      </Link>

      <div>
        <h2 className="text-3xl font-bold">Create Character</h2>
        <p className="text-text-muted">Add a new character to the platform</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="card max-w-3xl space-y-6">
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
              Character Name *
            </label>
            <input {...register('name')} type="text" id="name" className="input" />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="slug" className="block text-sm font-medium text-text mb-1">
              Slug (URL) *
            </label>
            <input {...register('slug')} type="text" id="slug" className="input" placeholder="character-name" />
            {errors.slug && <p className="mt-1 text-sm text-red-500">{errors.slug.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="tagline" className="block text-sm font-medium text-text mb-1">
            Tagline (optional)
          </label>
          <input {...register('tagline')} type="text" id="tagline" className="input" placeholder="A brief one-liner" />
          {errors.tagline && <p className="mt-1 text-sm text-red-500">{errors.tagline.message}</p>}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-text mb-1">
            Description *
          </label>
          <textarea {...register('description')} id="description" rows={3} className="input" />
          {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
        </div>

        <div>
          <label htmlFor="personalityStory" className="block text-sm font-medium text-text mb-1">
            Personality Story *
          </label>
          <textarea {...register('personalityStory')} id="personalityStory" rows={6} className="input" />
          {errors.personalityStory && <p className="mt-1 text-sm text-red-500">{errors.personalityStory.message}</p>}
          <p className="text-xs text-text-muted mt-1">Detailed character background and personality traits</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="messageCost" className="block text-sm font-medium text-text mb-1">
              Message Cost (credits) *
            </label>
            <input {...register('messageCost', { valueAsNumber: true })} type="number" id="messageCost" className="input" min="1" />
            {errors.messageCost && <p className="mt-1 text-sm text-red-500">{errors.messageCost.message}</p>}
          </div>

          <div className="flex items-center space-x-3 pt-7">
            <input {...register('isActive')} type="checkbox" id="isActive" className="w-5 h-5 text-accent" />
            <label htmlFor="isActive" className="text-sm font-medium text-text">
              Active (visible to users)
            </label>
          </div>
        </div>

        <div className="flex items-center space-x-4 pt-4">
          <button type="submit" disabled={loading} className="btn btn-primary flex items-center space-x-2">
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              'Create Character'
            )}
          </button>
          <Link href="/admin/characters" className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
