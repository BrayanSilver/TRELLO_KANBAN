# Trello Clone — Quadros Kanban

Clone do Trello com **Next.js + NestJS + TypeScript**: quadros, listas, cards com drag-and-drop, modal de detalhes e persistência mock em JSON.

![Quadro Kanban — listas Backlog, Em andamento, Revisão e Concluído](fotosProjeto/1.png)

## Sobre o projeto

Gerenciamento de tarefas no estilo Trello: crie quadros, organize colunas (listas), adicione cards com etiquetas, checklists, datas e membros, e mova cards entre listas. Ideal para demonstrar CRUD REST, estado no frontend e UX de produtividade.

## Funcionalidades

| Recurso | Descrição |
|---------|-----------|
| Quadros | Listar, criar, favoritar e abrir quadros |
| Listas | Colunas Kanban com adicionar e excluir |
| Cards | Criar, editar, excluir e arrastar entre listas |
| Detalhes | Modal com título, descrição, etiquetas e membros |
| Persistência | Dados em `backend/src/data/boards.json` |

## Stack

| Camada | Tecnologias |
|--------|-------------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS, Lucide |
| Backend | NestJS 10, Express, TypeScript, JSON mock |

## Como rodar

### 1. Backend (porta **3003**)

```bash
cd backend
npm install
npm run start:dev
```

API: `http://localhost:3003/api`

### 2. Frontend (porta **3000**)

```bash
cd frontend
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## API (prefixo `/api`)

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/boards` | Resumo dos quadros |
| GET | `/boards/:id` | Quadro completo |
| POST | `/boards` | Criar quadro |
| PATCH | `/boards/:id` | Atualizar quadro |
| POST | `/boards/:boardId/lists` | Criar lista |
| POST | `/boards/:boardId/lists/:listId/cards` | Criar card |
| PATCH | `/boards/:boardId/cards/:cardId/move` | Mover card |
| DELETE | `/boards/:boardId/lists/:listId` | Excluir lista |
| DELETE | `/boards/:boardId/lists/:listId/cards/:cardId` | Excluir card |

## Estrutura

```
Trello clone/
├── fotosProjeto/     # Capturas de tela
├── backend/        # NestJS API
│   └── src/data/boards.json
└── frontend/       # Next.js App Router
    └── src/
        ├── app/      # Páginas
        ├── components/
        └── lib/api.ts
```

## Galeria

### Quadro Kanban
![Board com listas, cards, etiquetas e checklists](fotosProjeto/1.png)

### Galeria de quadros
![Lista de quadros e favoritos](fotosProjeto/2.png)

### Criar quadro
![Formulário de novo quadro](fotosProjeto/3.png)

### Modal do card
![Detalhes — descrição, membros e etiquetas](fotosProjeto/4.png)

### Drag and drop
![Movimentação de cards entre listas](fotosProjeto/5.png)
