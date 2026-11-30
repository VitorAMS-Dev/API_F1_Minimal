# 🏎️ F1 Minimal API

API REST com dados da temporada de Fórmula 1 (equipes e pilotos), construída no padrão
**Minimal API** com **Fastify** + TypeScript — rotas registradas diretamente com schemas
de validação/serialização, sem camadas de Controller separadas (o padrão minimal API
concentra a lógica de request/response na própria definição da rota, delegando as regras
de negócio aos services).

## Stack
- Node.js
- Fastify 4
- TypeScript

## Estrutura de pastas
```
f1-minimal-api/
├── package.json
├── tsconfig.json
├── src/
│   ├── server.ts                # Entrypoint — sobe o servidor
│   ├── app.ts                   # Monta a instância Fastify, plugins e error handlers
│   ├── types/
│   │   └── models.ts            # Interfaces (Team, Driver, DriverResponse)
│   ├── data/
│   │   ├── teams.ts             # Mock de equipes
│   │   └── drivers.ts           # Mock de pilotos
│   ├── repositories/
│   │   ├── teamRepository.ts
│   │   └── driverRepository.ts
│   ├── services/
│   │   ├── teamService.ts
│   │   └── driverService.ts     # Regras de negócio + filtro por equipe
│   ├── schemas/
│   │   ├── teamSchemas.ts       # JSON Schema de serialização
│   │   └── driverSchemas.ts     # JSON Schema de validação + serialização
│   └── routes/
│       ├── teamRoutes.ts        # GET /teams
│       └── driverRoutes.ts      # GET /drivers, GET /drivers/:id
```

## Como executar

```bash
npm install
npm run dev      # desenvolvimento com hot reload

# ou build de produção:
npm run build
npm start
```

Servidor sobe em `http://localhost:3001`.

## Endpoints

### `GET /teams`
Lista todas as equipes.

**Resposta (200):**
```json
[
  {
    "id": 2,
    "name": "Ferrari",
    "fullName": "Scuderia Ferrari",
    "base": "Maranello, Itália",
    "principal": "Frédéric Vasseur",
    "championshipsWon": 16
  }
]
```

### `GET /drivers`
Lista pilotos. Aceita filtro opcional `?team=` por **id numérico** ou **nome parcial** (case-insensitive).

```
GET http://localhost:3001/drivers
GET http://localhost:3001/drivers?team=ferrari
GET http://localhost:3001/drivers?team=1
```

**Resposta (200):**
```json
[
  {
    "id": 3,
    "name": "Charles Leclerc",
    "nationality": "Monegasca",
    "number": 16,
    "teamId": 2,
    "teamName": "Ferrari",
    "podiums": 40,
    "wins": 8
  }
]
```

### `GET /drivers/:id`
Retorna um piloto específico.

```
GET http://localhost:3001/drivers/1
```

**Resposta (200):**
```json
{
  "id": 1,
  "name": "Max Verstappen",
  "nationality": "Holandesa",
  "number": 1,
  "teamId": 1,
  "teamName": "Red Bull Racing",
  "podiums": 112,
  "wins": 63
}
```

**Resposta (404) — id inexistente:**
```json
{ "message": "Piloto com id 999 não encontrado" }
```

**Resposta (400) — id em formato inválido (ex.: `/drivers/abc`):**
```json
{ "message": "Parâmetros de requisição inválidos", "details": [ /* detalhes do ajv */ ] }
```

## Observações de design
- Os `schemas` fazem dupla função no Fastify: **validam** a entrada (`querystring`, `params`) e
  **serializam** a saída de forma otimizada (mais rápido que `JSON.stringify` genérico).
- `app.setErrorHandler` centraliza o tratamento de erros, incluindo erros de validação do Fastify
  (`error.validation`) e erros de negócio lançados pelos services (`DriverNotFoundError`).
- `app.setNotFoundHandler` padroniza a resposta para rotas inexistentes.
