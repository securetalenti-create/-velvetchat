'use client';

import { User as UserIcon } from 'lucide-react';

export default function User({ className = "w-8 h-8" }: { className?: string }) {
  return <UserIcon className={className} />;
}
