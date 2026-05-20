'use client';

import { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { api } from '@/lib/api';
import type { Board, Card, List, User } from '@/lib/types';
import { AppHeader } from './AppHeader';
import { ListColumn } from './ListColumn';
import { CardModal } from './CardModal';

interface BoardViewProps {
  boardId: string;
}

export function BoardView({ boardId }: BoardViewProps) {
  const [board, setBoard] = useState<Board | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<{
    card: Card;
    listId: string;
    listTitle: string;
  } | null>(null);
  const [dragging, setDragging] = useState<{ cardId: string; listId: string } | null>(null);
  const [addingList, setAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');

  const loadBoard = useCallback(async () => {
    try {
      setLoading(true);
      const [boardData, usersData] = await Promise.all([
        api.boards.get(boardId),
        api.users(),
      ]);
      boardData.lists.sort((a, b) => a.position - b.position);
      boardData.lists.forEach((list) => {
        list.cards.sort((a, b) => a.position - b.position);
      });
      setBoard(boardData);
      setUsers(usersData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar quadro');
    } finally {
      setLoading(false);
    }
  }, [boardId]);

  useEffect(() => {
    loadBoard();
  }, [loadBoard]);

  const handleDropCard = async (targetListId: string, position: number) => {
    if (!dragging || !board) return;
    const { cardId, listId: sourceListId } = dragging;
    setDragging(null);

    if (sourceListId === targetListId) {
      const list = board.lists.find((l) => l.id === targetListId);
      const card = list?.cards.find((c) => c.id === cardId);
      if (!card || card.position === position) return;
    }

    try {
      await api.cards.move(board.id, cardId, targetListId, position);
      await loadBoard();
    } catch {
      setError('Não foi possível mover o card');
    }
  };

  const handleAddCard = async (listId: string, title: string) => {
    if (!board) return;
    try {
      await api.cards.create(board.id, listId, title);
      await loadBoard();
    } catch {
      setError('Não foi possível criar o card');
    }
  };

  const handleAddList = async () => {
    if (!board || !newListTitle.trim()) return;
    try {
      await api.lists.create(board.id, newListTitle.trim());
      setNewListTitle('');
      setAddingList(false);
      await loadBoard();
    } catch {
      setError('Não foi possível criar a lista');
    }
  };

  const handleDeleteList = async (listId: string) => {
    if (!board || !confirm('Excluir esta lista e todos os cards?')) return;
    try {
      await api.lists.delete(board.id, listId);
      await loadBoard();
    } catch {
      setError('Não foi possível excluir a lista');
    }
  };

  const handleSaveCard = async (data: Partial<Card>) => {
    if (!board || !selectedCard) return;
    try {
      await api.cards.update(
        board.id,
        selectedCard.listId,
        selectedCard.card.id,
        data,
      );
      await loadBoard();
    } catch {
      setError('Não foi possível salvar o card');
    }
  };

  const handleDeleteCard = async () => {
    if (!board || !selectedCard) return;
    try {
      await api.cards.delete(board.id, selectedCard.listId, selectedCard.card.id);
      setSelectedCard(null);
      await loadBoard();
    } catch {
      setError('Não foi possível excluir o card');
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen ${board?.background ?? 'bg-trello-blue'}`}>
        <AppHeader variant="board" boardTitle="Carregando..." />
        <p className="p-8 text-white">Carregando quadro...</p>
      </div>
    );
  }

  if (error && !board) {
    return (
      <div className="min-h-screen bg-trello-blue p-8 text-white">
        <AppHeader />
        <p className="mt-4">{error}</p>
        <p className="mt-2 text-sm text-white/80">
          Verifique se o backend está rodando em http://localhost:3003
        </p>
      </div>
    );
  }

  if (!board) return null;

  return (
    <div className={`flex min-h-screen flex-col ${board.background}`}>
      <AppHeader variant="board" boardTitle={board.title} />

      {error && (
        <div className="mx-4 mt-2 rounded bg-red-500/90 px-3 py-2 text-sm text-white">
          {error}
          <button type="button" className="ml-2 underline" onClick={() => setError(null)}>
            fechar
          </button>
        </div>
      )}

      <main className="flex flex-1 gap-4 overflow-x-auto p-4 scrollbar-thin">
        {board.lists.map((list: List) => (
          <ListColumn
            key={list.id}
            list={list}
            users={users}
            draggingCardId={dragging?.cardId ?? null}
            onDragStartCard={(cardId, listId) => setDragging({ cardId, listId })}
            onDropCard={handleDropCard}
            onOpenCard={(card) =>
              setSelectedCard({ card, listId: list.id, listTitle: list.title })
            }
            onAddCard={handleAddCard}
            onDeleteList={handleDeleteList}
          />
        ))}

        <section className="w-72 shrink-0">
          {addingList ? (
            <div className="rounded-xl bg-trello-gray-light/95 p-3">
              <input
                value={newListTitle}
                onChange={(e) => setNewListTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddList();
                  if (e.key === 'Escape') setAddingList(false);
                }}
                placeholder="Título da lista..."
                className="w-full rounded border border-blue-400 px-3 py-2 text-sm outline-none ring-2 ring-blue-200"
                autoFocus
              />
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleAddList}
                  className="rounded bg-trello-blue px-3 py-1.5 text-sm font-medium text-white"
                >
                  Adicionar lista
                </button>
                <button
                  type="button"
                  onClick={() => setAddingList(false)}
                  className="rounded px-2 py-1.5 text-sm text-trello-gray"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAddingList(true)}
              className="flex w-full items-center gap-2 rounded-xl bg-white/20 px-4 py-3 text-sm font-medium text-white hover:bg-white/30"
            >
              <Plus className="h-5 w-5" />
              Adicionar outra lista
            </button>
          )}
        </section>
      </main>

      {selectedCard && (
        <CardModal
          card={selectedCard.card}
          listTitle={selectedCard.listTitle}
          users={users}
          onClose={() => setSelectedCard(null)}
          onSave={handleSaveCard}
          onDelete={handleDeleteCard}
        />
      )}
    </div>
  );
}
