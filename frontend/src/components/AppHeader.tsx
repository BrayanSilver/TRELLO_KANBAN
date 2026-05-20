'use client';

import Link from 'next/link';
import { LayoutGrid } from 'lucide-react';

interface AppHeaderProps {
  variant?: 'home' | 'board';
  boardTitle?: string;
}

export function AppHeader({ variant = 'home', boardTitle }: AppHeaderProps) {
  return (
    <header
      className={
        variant === 'board'
          ? 'flex items-center gap-3 px-4 py-2 text-white'
          : 'bg-trello-blue px-4 py-3 text-white shadow-md'
      }
    >
      <Link
        href="/"
        className="flex items-center gap-2 rounded px-2 py-1.5 transition hover:bg-white/20"
      >
        <LayoutGrid className="h-6 w-6" />
        <span className="text-lg font-bold tracking-tight">Trello Clone</span>
      </Link>
      {variant === 'board' && boardTitle && (
        <>
          <span className="text-white/60">/</span>
          <h1 className="truncate text-base font-semibold">{boardTitle}</h1>
        </>
      )}
    </header>
  );
}
