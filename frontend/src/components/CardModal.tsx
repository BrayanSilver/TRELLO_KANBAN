'use client';

import { useEffect, useState } from 'react';
import { X, Trash2, AlignLeft } from 'lucide-react';
import type { Card, User } from '@/lib/types';

interface CardModalProps {
  card: Card;
  listTitle: string;
  users: User[];
  onClose: () => void;
  onSave: (data: Partial<Card>) => void;
  onDelete: () => void;
}

export function CardModal({
  card,
  listTitle,
  users,
  onClose,
  onSave,
  onDelete,
}: CardModalProps) {
  const [title, setTitle] = useState(card.title);
  const [description, setDescription] = useState(card.description);

  useEffect(() => {
    setTitle(card.title);
    setDescription(card.description);
  }, [card]);

  const handleSave = () => {
    onSave({ title: title.trim(), description: description.trim() });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-12"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-trello-gray-light shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between rounded-t-xl bg-white px-4 py-3">
          <textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSave}
            className="w-full resize-none text-lg font-semibold text-trello-navy outline-none"
            rows={2}
          />
          <button
            type="button"
            onClick={onClose}
            className="ml-2 rounded p-1 text-trello-gray hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4 p-4">
          <div className="space-y-4">
            <p className="text-xs text-trello-gray">
              na lista <span className="font-medium">{listTitle}</span>
            </p>

            <section>
              <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-trello-navy">
                <AlignLeft className="h-4 w-4" />
                Descrição
              </h3>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleSave}
                placeholder="Adicione uma descrição mais detalhada..."
                className="min-h-[100px] w-full resize-none rounded-lg border border-gray-200 bg-white p-3 text-sm text-trello-navy outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </section>

            {card.labels.length > 0 && (
              <section>
                <h3 className="mb-2 text-xs font-semibold uppercase text-trello-gray">
                  Etiquetas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {card.labels.map((l) => (
                    <span
                      key={l.id}
                      className="rounded px-2 py-1 text-xs font-medium text-white bg-blue-500"
                    >
                      {l.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {card.members.length > 0 && (
              <section>
                <h3 className="mb-2 text-xs font-semibold uppercase text-trello-gray">
                  Membros
                </h3>
                <div className="flex gap-2">
                  {card.members.map((id) => {
                    const user = users.find((u) => u.id === id);
                    if (!user) return null;
                    return (
                      <span
                        key={id}
                        title={user.name}
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white ${user.color}`}
                      >
                        {user.initials}
                      </span>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-2">
            <p className="text-xs font-semibold uppercase text-trello-gray">Ações</p>
            <button
              type="button"
              onClick={onDelete}
              className="flex w-full items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              Excluir card
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
