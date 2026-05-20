'use client';

import { useState } from 'react';
import { MoreHorizontal, Plus, Trash2 } from 'lucide-react';
import type { Card, List, User } from '@/lib/types';
import { CardItem } from './CardItem';

interface ListColumnProps {
  list: List;
  users: User[];
  draggingCardId: string | null;
  onDragStartCard: (cardId: string, listId: string) => void;
  onDropCard: (listId: string, position: number) => void;
  onOpenCard: (card: Card) => void;
  onAddCard: (listId: string, title: string) => void;
  onDeleteList: (listId: string) => void;
}

export function ListColumn({
  list,
  users,
  draggingCardId,
  onDragStartCard,
  onDropCard,
  onOpenCard,
  onAddCard,
  onDeleteList,
}: ListColumnProps) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAdd = () => {
    if (!title.trim()) return;
    onAddCard(list.id, title.trim());
    setTitle('');
    setAdding(false);
  };

  return (
    <section
      className="flex w-72 shrink-0 flex-col max-h-full"
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDropCard(list.id, list.cards.length)}
    >
      <div className="flex max-h-full flex-col rounded-xl bg-trello-gray-light/95">
        <div className="flex items-center justify-between px-2 py-2">
          <h2 className="px-2 text-sm font-semibold text-trello-navy">{list.title}</h2>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded p-1 text-trello-gray hover:bg-black/10"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 z-20 w-40 rounded-lg bg-white py-1 shadow-lg ring-1 ring-black/10">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteList(list.id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Excluir lista
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          className="scrollbar-thin flex flex-col gap-2 overflow-y-auto px-2 pb-2"
          style={{ maxHeight: 'calc(100vh - 220px)' }}
        >
          {list.cards.map((card, index) => (
            <div
              key={card.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.stopPropagation();
                onDropCard(list.id, index);
              }}
              className={draggingCardId === card.id ? 'opacity-40' : ''}
            >
              <CardItem
                card={card}
                users={users}
                onOpen={() => onOpenCard(card)}
                onDragStart={() => onDragStartCard(card.id, list.id)}
              />
            </div>
          ))}
        </div>

        <div className="p-2">
          {adding ? (
            <div className="rounded-lg bg-white p-2 shadow-sm">
              <textarea
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAdd();
                  }
                  if (e.key === 'Escape') setAdding(false);
                }}
                placeholder="Título do card..."
                className="w-full resize-none rounded border border-blue-400 p-2 text-sm outline-none ring-2 ring-blue-200"
                rows={2}
                autoFocus
              />
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="rounded bg-trello-blue px-3 py-1.5 text-sm font-medium text-white hover:bg-trello-blue-dark"
                >
                  Adicionar card
                </button>
                <button
                  type="button"
                  onClick={() => setAdding(false)}
                  className="rounded px-2 py-1.5 text-sm text-trello-gray hover:bg-gray-100"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-trello-gray hover:bg-black/10"
            >
              <Plus className="h-4 w-4" />
              Adicionar um card
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
