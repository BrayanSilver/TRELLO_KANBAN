'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import type { BoardSummary } from '@/lib/types';

interface BoardTileProps {
  board: BoardSummary;
  onToggleStar: (id: string, starred: boolean) => void;
}

export function BoardTile({ board, onToggleStar }: BoardTileProps) {
  return (
    <div className="group relative">
      <Link
        href={`/board/${board.id}`}
        className={`block h-24 rounded-lg p-3 text-white shadow-md transition hover:brightness-110 ${board.background}`}
      >
        <h3 className="line-clamp-2 text-base font-semibold">{board.title}</h3>
        <p className="mt-2 text-xs text-white/80">
          {board.listCount} listas · {board.cardCount} cards
        </p>
      </Link>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          onToggleStar(board.id, !board.starred);
        }}
        className="absolute right-2 top-2 rounded p-1 opacity-0 transition hover:bg-black/20 group-hover:opacity-100"
        aria-label={board.starred ? 'Remover dos favoritos' : 'Favoritar'}
      >
        <Star
          className={`h-4 w-4 ${board.starred ? 'fill-yellow-300 text-yellow-300' : 'text-white'}`}
        />
      </button>
    </div>
  );
}
