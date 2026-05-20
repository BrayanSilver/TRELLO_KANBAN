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

export interface User {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export interface BoardsData {
  boards: Board[];
  users: User[];
}

export interface BoardSummary {
  id: string;
  title: string;
  background: string;
  starred: boolean;
  listCount: number;
  cardCount: number;
}

export interface CreateBoardDto {
  title: string;
  background?: string;
}

export interface UpdateBoardDto {
  title?: string;
  background?: string;
  starred?: boolean;
}

export interface CreateListDto {
  title: string;
}

export interface UpdateListDto {
  title?: string;
  position?: number;
}

export interface CreateCardDto {
  title: string;
  description?: string;
}

export interface UpdateCardDto {
  title?: string;
  description?: string;
  dueDate?: string | null;
  labels?: Label[];
  members?: string[];
  checklist?: ChecklistProgress;
  position?: number;
  listId?: string;
}

export interface MoveCardDto {
  listId: string;
  position: number;
}
