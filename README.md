# Ask Docs API

An API that answers questions about your documents and shows where each answer came from.

> 🚧 Work in progress. See the [roadmap](#roadmap) for what is ready.

## How it will work

```mermaid
flowchart LR
  A[Upload document] --> B[Queue]
  B --> C[Split into chunks]
  C --> D[Create embeddings]
  D --> E[(Postgres + pgvector)]
  Q[Question] --> S[Find similar chunks]
  E --> S
  S --> L[LLM]
  L --> R[Answer with sources]
```

## Tech stack

NestJS, TypeScript, PostgreSQL, pgvector and Docker.

## Getting started

You need Node.js and Docker.

```bash
git clone https://github.com/brenoo2018/ask-docs-api.git
cd ask-docs-api
cp .env.example .env
npm install
docker compose up -d
npm run start:dev
```

Check that the API can reach the database:

```bash
curl http://localhost:3000/health
```

## Design decisions

| Decision | Why |
|---|---|
| Delete chunks with their document | A chunk is useless alone and may contain personal data |
| Unique `(document_id, chunk_index)` | Keeps the order and blocks duplicate chunks |
| `failed` status | The user can see that something went wrong |

## Roadmap

- [x] Database schema and local setup
- [ ] Document upload and validation
- [ ] Background processing with retries
- [ ] Chunking and embeddings
- [ ] Vector search
- [ ] Answers with sources
- [ ] Evals
- [ ] Tests and CI