import type {
  Board,
  BoardSummary,
  Card,
  List,
  User,
} from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3003/api';

async function request<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `API error: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  users: () => request<User[]>('/boards/users'),

  boards: {
    list: () => request<BoardSummary[]>('/boards'),
    get: (id: string) => request<Board>(`/boards/${id}`),
    create: (title: string, background?: string) =>
      request<Board>('/boards', {
        method: 'POST',
        body: JSON.stringify({ title, background }),
      }),
    update: (id: string, data: Partial<Pick<Board, 'title' | 'background' | 'starred'>>) =>
      request<Board>(`/boards/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ deleted: boolean }>(`/boards/${id}`, { method: 'DELETE' }),
  },

  lists: {
    create: (boardId: string, title: string) =>
      request<List>(`/boards/${boardId}/lists`, {
        method: 'POST',
        body: JSON.stringify({ title }),
      }),
    update: (boardId: string, listId: string, data: { title?: string; position?: number }) =>
      request<List>(`/boards/${boardId}/lists/${listId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    delete: (boardId: string, listId: string) =>
      request<{ deleted: boolean }>(`/boards/${boardId}/lists/${listId}`, {
        method: 'DELETE',
      }),
  },

  cards: {
    create: (boardId: string, listId: string, title: string) =>
      request<Card>(`/boards/${boardId}/lists/${listId}/cards`, {
        method: 'POST',
        body: JSON.stringify({ title }),
      }),
    update: (
      boardId: string,
      listId: string,
      cardId: string,
      data: Partial<Card> & { listId?: string },
    ) =>
      request<Card>(`/boards/${boardId}/lists/${listId}/cards/${cardId}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    move: (boardId: string, cardId: string, listId: string, position: number) =>
      request<Card>(`/boards/${boardId}/cards/${cardId}/move`, {
        method: 'PATCH',
        body: JSON.stringify({ listId, position }),
      }),
    delete: (boardId: string, listId: string, cardId: string) =>
      request<{ deleted: boolean }>(
        `/boards/${boardId}/lists/${listId}/cards/${cardId}`,
        { method: 'DELETE' },
      ),
  },
};
