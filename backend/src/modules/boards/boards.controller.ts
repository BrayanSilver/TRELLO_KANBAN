import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { BoardsService } from './boards.service';
import {
  CreateBoardDto,
  CreateCardDto,
  CreateListDto,
  MoveCardDto,
  UpdateBoardDto,
  UpdateCardDto,
  UpdateListDto,
} from '../../types/board.types';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get('users')
  getUsers() {
    return this.boardsService.getUsers();
  }

  @Get()
  findAll() {
    return this.boardsService.getAllSummaries();
  }

  @Get('full')
  findAllFull() {
    return this.boardsService.getAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.boardsService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateBoardDto) {
    return this.boardsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateBoardDto) {
    return this.boardsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.boardsService.remove(id);
  }

  @Post(':boardId/lists')
  createList(
    @Param('boardId') boardId: string,
    @Body() dto: CreateListDto,
  ) {
    return this.boardsService.createList(boardId, dto);
  }

  @Patch(':boardId/lists/:listId')
  updateList(
    @Param('boardId') boardId: string,
    @Param('listId') listId: string,
    @Body() dto: UpdateListDto,
  ) {
    return this.boardsService.updateList(boardId, listId, dto);
  }

  @Delete(':boardId/lists/:listId')
  removeList(
    @Param('boardId') boardId: string,
    @Param('listId') listId: string,
  ) {
    return this.boardsService.removeList(boardId, listId);
  }

  @Post(':boardId/lists/:listId/cards')
  createCard(
    @Param('boardId') boardId: string,
    @Param('listId') listId: string,
    @Body() dto: CreateCardDto,
  ) {
    return this.boardsService.createCard(boardId, listId, dto);
  }

  @Patch(':boardId/lists/:listId/cards/:cardId')
  updateCard(
    @Param('boardId') boardId: string,
    @Param('listId') listId: string,
    @Param('cardId') cardId: string,
    @Body() dto: UpdateCardDto,
  ) {
    return this.boardsService.updateCard(boardId, listId, cardId, dto);
  }

  @Patch(':boardId/cards/:cardId/move')
  moveCard(
    @Param('boardId') boardId: string,
    @Param('cardId') cardId: string,
    @Body() dto: MoveCardDto,
  ) {
    return this.boardsService.moveCard(boardId, cardId, dto);
  }

  @Delete(':boardId/lists/:listId/cards/:cardId')
  removeCard(
    @Param('boardId') boardId: string,
    @Param('listId') listId: string,
    @Param('cardId') cardId: string,
  ) {
    return this.boardsService.removeCard(boardId, listId, cardId);
  }
}
