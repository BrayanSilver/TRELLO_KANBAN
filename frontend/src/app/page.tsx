'use client';

import { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { api } from '@/lib/api';
import type { BoardSummary } from '@/lib/types';
import { AppHeader } from '@/components/AppHeader';
import { BoardTile } from '@/components/BoardTile';

const BOARD_BACKGROUNDS = [
  'bg-gradient-to-br from-blue-600 to-blue-800',
  'bg-gradient-to-br from-violet-600 to-purple-800',
  'bg-gradient-to-br from-emerald-600 to-teal-800',
  'bg-gradient-to-br from-rose-500 to-pink-700',
  'bg-gradient-to-br from-amber-500 to-orange-700',
];

export default function HomePage() {
  const [boards, setBoards] = useState<BoardSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const loadBoards = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.boards.list();
      setBoards(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar quadros');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBoards();
  }, [loadBoards]);

  const handleCreate = async () => {
    if (!newTitle.trim()) return;
    try {
      const bg =
        BOARD_BACKGROUNDS[Math.floor(Math.random() * BOARD_BACKGROUNDS.length)];
      await api.boards.create(newTitle.trim(), bg);
      setNewTitle('');
      setCreating(false);
      await loadBoards();
    } catch {
      setError('Não foi possível criar o quadro');
    }
  };

  const handleToggleStar = async (id: string, starred: boolean) => {
    try {
      await api.boards.update(id, { starred });
      setBoards((prev) =>
        prev.map((b) => (b.id === id ? { ...b, starred } : b)),
      );
    } catch {
      setError('Não foi possível atualizar favorito');
    }
  };

  const starred = boards.filter((b) => b.starred);
  const others = boards.filter((b) => !b.starred);

  return (
    <div className="min-h-screen bg-neutral-100">
      <AppHeader />

      <main className="mx-auto max-w-6xl px-6 py-8">
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
            <p className="mt-1 text-xs text-red-500">
              Inicie o backend: cd backend && npm run start:dev
            </p>
          </div>
        )}

        {loading ? (
          <p className="text-trello-gray">Carregando quadros...</p>
        ) : (
          <>
            {starred.length > 0 && (
              <section className="mb-8">
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-trello-gray">
                  Quadros favoritos
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {starred.map((board) => (
                    <BoardTile
                      key={board.id}
                      board={board}
                      onToggleStar={handleToggleStar}
                    />
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-trello-gray">
                Seus quadros
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {others.map((board) => (
                  <BoardTile
                    key={board.id}
                    board={board}
                    onToggleStar={handleToggleStar}
                  />
                ))}

                {creating ? (
                  <div className="rounded-lg bg-trello-gray-light p-3">
                    <input
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCreate();
                        if (e.key === 'Escape') setCreating(false);
                      }}
                      placeholder="Nome do quadro..."
                      className="w-full rounded border border-blue-400 px-3 py-2 text-sm outline-none ring-2 ring-blue-100"
                      autoFocus
                    />
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={handleCreate}
                        className="rounded bg-trello-blue px-3 py-1.5 text-sm font-medium text-white"
                      >
                        Criar
                      </button>
                      <button
                        type="button"
                        onClick={() => setCreating(false)}
                        className="rounded px-2 py-1.5 text-sm text-trello-gray"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCreating(true)}
                    className="flex h-24 items-center gap-2 rounded-lg bg-black/5 px-4 text-trello-gray transition hover:bg-black/10"
                  >
                    <Plus className="h-5 w-5" />
                    Criar novo quadro
                  </button>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
