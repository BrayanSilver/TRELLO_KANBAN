export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface ChecklistProgress {
  done: number;
  total: number;
}

export interface Card {
  id: string;
  title: string;
  description: string;
  position: number;
  labels: Label[];
  dueDate: string | null;
  members: string[];
  checklist: ChecklistProgress;
}

export interface List {
  id: string;
  title: string;
  position: number;
  cards: Card[];
}

export interface Board {
  id: string;
  title: string;
  background: string;
  starred: boolean;
  lists: List[];
}

export interface BoardSummary {
  id: string;
  title: string;
  background: string;
  starred: boolean;
  listCount: number;
  cardCount: number;
}

export interface User {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export const LABEL_COLORS: Record<string, string> = {
  green: 'bg-emerald-500',
  yellow: 'bg-amber-400',
  orange: 'bg-orange-500',
  red: 'bg-red-500',
  purple: 'bg-purple-500',
  blue: 'bg-blue-500',
  sky: 'bg-sky-400',
  pink: 'bg-pink-500',
};
