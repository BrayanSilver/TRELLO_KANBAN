'use client';

import { Calendar, CheckSquare } from 'lucide-react';
import type { Card, User } from '@/lib/types';
import { LABEL_COLORS } from '@/lib/types';

interface CardItemProps {
  card: Card;
  users: User[];
  onOpen: () => void;
  onDragStart: () => void;
}

export function CardItem({ card, users, onOpen, onDragStart }: CardItemProps) {
  const isOverdue =
    card.dueDate &&
    new Date(card.dueDate) < new Date() &&
    card.checklist.done < card.checklist.total;
  const isDueSoon =
    card.dueDate &&
    !isOverdue &&
    new Date(card.dueDate) <= new Date(Date.now() + 2 * 86400000);

  return (
    <article
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        onDragStart();
      }}
      onClick={onOpen}
      className="cursor-pointer rounded-lg bg-white p-2 shadow-sm ring-1 ring-black/5 transition hover:bg-gray-50"
    >
      {card.labels.length > 0 && (
        <div className="mb-1.5 flex flex-wrap gap-1">
          {card.labels.map((label) => (
            <span
              key={label.id}
              title={label.name}
              className={`h-2 w-10 rounded-sm ${LABEL_COLORS[label.color] ?? 'bg-gray-400'}`}
            />
          ))}
        </div>
      )}

      <p className="text-sm font-medium text-trello-navy">{card.title}</p>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        {card.dueDate && (
          <span
            className={`flex items-center gap-1 rounded px-1.5 py-0.5 text-xs ${
              isOverdue
                ? 'bg-red-100 text-red-700'
                : isDueSoon
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-trello-gray-light text-trello-gray'
            }`}
          >
            <Calendar className="h-3 w-3" />
            {new Date(card.dueDate).toLocaleDateString('pt-BR', {
              day: 'numeric',
              month: 'short',
            })}
          </span>
        )}
        {card.checklist.total > 0 && (
          <span
            className={`flex items-center gap-1 text-xs ${
              card.checklist.done === card.checklist.total
                ? 'text-emerald-600'
                : 'text-trello-gray'
            }`}
          >
            <CheckSquare className="h-3 w-3" />
            {card.checklist.done}/{card.checklist.total}
          </span>
        )}
        {card.members.length > 0 && (
          <div className="ml-auto flex -space-x-1">
            {card.members.slice(0, 3).map((memberId) => {
              const user = users.find((u) => u.id === memberId);
              if (!user) return null;
              return (
                <span
                  key={memberId}
                  title={user.name}
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold text-white ring-2 ring-white ${user.color}`}
                >
                  {user.initials}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
