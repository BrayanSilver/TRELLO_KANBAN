import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import {
  Board,
  BoardsData,
  BoardSummary,
  Card,
  CreateBoardDto,
  CreateCardDto,
  CreateListDto,
  List,
  MoveCardDto,
  UpdateBoardDto,
  UpdateCardDto,
  UpdateListDto,
} from '../../types/board.types';

@Injectable()
export class BoardsService {
  private readonly dataPath = path.join(__dirname, '../../data/boards.json');

  private readData(): BoardsData {
    const raw = fs.readFileSync(this.dataPath, 'utf-8');
    return JSON.parse(raw) as BoardsData;
  }

  private writeData(data: BoardsData): void {
    fs.writeFileSync(this.dataPath, JSON.stringify(data, null, 2), 'utf-8');
  }

  private findBoard(data: BoardsData, boardId: string): Board {
    const board = data.boards.find((b) => b.id === boardId);
    if (!board) throw new NotFoundException(`Board ${boardId} not found`);
    return board;
  }

  private findList(board: Board, listId: string): List {
    const list = board.lists.find((l) => l.id === listId);
    if (!list) throw new NotFoundException(`List ${listId} not found`);
    return list;
  }

  private findCard(list: List, cardId: string): Card {
    const card = list.cards.find((c) => c.id === cardId);
    if (!card) throw new NotFoundException(`Card ${cardId} not found`);
    return card;
  }

  getUsers() {
    return this.readData().users;
  }

  getAllSummaries(): BoardSummary[] {
    const { boards } = this.readData();
    return boards.map((board) => ({
      id: board.id,
      title: board.title,
      background: board.background,
      starred: board.starred,
      listCount: board.lists.length,
      cardCount: board.lists.reduce((sum, list) => sum + list.cards.length, 0),
    }));
  }

  getAll() {
    return this.readData().boards;
  }

  getById(boardId: string): Board {
    const data = this.readData();
    return this.findBoard(data, boardId);
  }

  create(dto: CreateBoardDto): Board {
    const data = this.readData();
    const board: Board = {
      id: `board-${uuidv4().slice(0, 8)}`,
      title: dto.title,
      background: dto.background ?? 'bg-gradient-to-br from-slate-600 to-slate-800',
      starred: false,
      lists: [
        {
          id: `list-${uuidv4().slice(0, 8)}`,
          title: 'A fazer',
          position: 0,
          cards: [],
        },
        {
          id: `list-${uuidv4().slice(0, 8)}`,
          title: 'Em andamento',
          position: 1,
          cards: [],
        },
        {
          id: `list-${uuidv4().slice(0, 8)}`,
          title: 'Concluído',
          position: 2,
          cards: [],
        },
      ],
    };
    data.boards.push(board);
    this.writeData(data);
    return board;
  }

  update(boardId: string, dto: UpdateBoardDto): Board {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    if (dto.title !== undefined) board.title = dto.title;
    if (dto.background !== undefined) board.background = dto.background;
    if (dto.starred !== undefined) board.starred = dto.starred;
    this.writeData(data);
    return board;
  }

  remove(boardId: string): { deleted: boolean } {
    const data = this.readData();
    const index = data.boards.findIndex((b) => b.id === boardId);
    if (index === -1) throw new NotFoundException(`Board ${boardId} not found`);
    data.boards.splice(index, 1);
    this.writeData(data);
    return { deleted: true };
  }

  createList(boardId: string, dto: CreateListDto): List {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    const list: List = {
      id: `list-${uuidv4().slice(0, 8)}`,
      title: dto.title,
      position: board.lists.length,
      cards: [],
    };
    board.lists.push(list);
    this.writeData(data);
    return list;
  }

  updateList(boardId: string, listId: string, dto: UpdateListDto): List {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    const list = this.findList(board, listId);
    if (dto.title !== undefined) list.title = dto.title;
    if (dto.position !== undefined) {
      list.position = dto.position;
      board.lists.sort((a, b) => a.position - b.position);
    }
    this.writeData(data);
    return list;
  }

  removeList(boardId: string, listId: string): { deleted: boolean } {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    const index = board.lists.findIndex((l) => l.id === listId);
    if (index === -1) throw new NotFoundException(`List ${listId} not found`);
    board.lists.splice(index, 1);
    board.lists.forEach((l, i) => {
      l.position = i;
    });
    this.writeData(data);
    return { deleted: true };
  }

  createCard(boardId: string, listId: string, dto: CreateCardDto): Card {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    const list = this.findList(board, listId);
    const card: Card = {
      id: `card-${uuidv4().slice(0, 8)}`,
      title: dto.title,
      description: dto.description ?? '',
      position: list.cards.length,
      labels: [],
      dueDate: null,
      members: [],
      checklist: { done: 0, total: 0 },
    };
    list.cards.push(card);
    this.writeData(data);
    return card;
  }

  updateCard(
    boardId: string,
    listId: string,
    cardId: string,
    dto: UpdateCardDto,
  ): Card {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    let sourceList = this.findList(board, listId);
    let card = this.findCard(sourceList, cardId);

    if (dto.listId && dto.listId !== listId) {
      sourceList.cards = sourceList.cards.filter((c) => c.id !== cardId);
      sourceList.cards.forEach((c, i) => {
        c.position = i;
      });
      const targetList = this.findList(board, dto.listId);
      card = { ...card, ...dto };
      delete (card as UpdateCardDto & { listId?: string }).listId;
      card.position =
        dto.position ?? targetList.cards.length;
      targetList.cards.push(card);
      targetList.cards.sort((a, b) => a.position - b.position);
      targetList.cards.forEach((c, i) => {
        c.position = i;
      });
    } else {
      if (dto.title !== undefined) card.title = dto.title;
      if (dto.description !== undefined) card.description = dto.description;
      if (dto.dueDate !== undefined) card.dueDate = dto.dueDate;
      if (dto.labels !== undefined) card.labels = dto.labels;
      if (dto.members !== undefined) card.members = dto.members;
      if (dto.checklist !== undefined) card.checklist = dto.checklist;
      if (dto.position !== undefined) {
        card.position = dto.position;
        sourceList.cards.sort((a, b) => a.position - b.position);
        sourceList.cards.forEach((c, i) => {
          c.position = i;
        });
      }
    }

    this.writeData(data);
    return card;
  }

  moveCard(boardId: string, cardId: string, dto: MoveCardDto): Card {
    const data = this.readData();
    const board = this.findBoard(data, boardId);

    let movedCard: Card | null = null;
    for (const list of board.lists) {
      const index = list.cards.findIndex((c) => c.id === cardId);
      if (index !== -1) {
        [movedCard] = list.cards.splice(index, 1);
        list.cards.forEach((c, i) => {
          c.position = i;
        });
        break;
      }
    }
    if (!movedCard) throw new NotFoundException(`Card ${cardId} not found`);

    const targetList = this.findList(board, dto.listId);
    movedCard.position = dto.position;
    targetList.cards.splice(dto.position, 0, movedCard);
    targetList.cards.forEach((c, i) => {
      c.position = i;
    });

    this.writeData(data);
    return movedCard;
  }

  removeCard(boardId: string, listId: string, cardId: string): { deleted: boolean } {
    const data = this.readData();
    const board = this.findBoard(data, boardId);
    const list = this.findList(board, listId);
    const index = list.cards.findIndex((c) => c.id === cardId);
    if (index === -1) throw new NotFoundException(`Card ${cardId} not found`);
    list.cards.splice(index, 1);
    list.cards.forEach((c, i) => {
      c.position = i;
    });
    this.writeData(data);
    return { deleted: true };
  }
}
