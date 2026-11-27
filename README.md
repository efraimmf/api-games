# API Games

API NestJS do Trilha Azul para consultar o catálogo de jogos e baixar seus pacotes HTML5.

## Rodar no Mac

Na raiz da `api-games`, use o mesmo `.env` que configura as credenciais do RustFS no Compose. As variáveis usadas pelo Nest são:

| Variável            | Valor para o teste local           |
| ------------------- | ---------------------------------- |
| `RUSTFS_ACCESS_KEY` | A conta configurada no RustFS      |
| `RUSTFS_SECRET_KEY` | A chave configurada no RustFS      |
| `S3_ENDPOINT`       | `http://127.0.0.1:9000` por padrão |
| `S3_BUCKET`         | `games` por padrão                 |
| `S3_REGION`         | `us-east-1` por padrão             |
| `PORT`              | `3000` por padrão                  |

```bash
npm ci
docker compose up -d storage
npm run start:dev
```

O [Swagger UI](http://localhost:3000/docs) documenta as rotas. O documento OpenAPI está em [`/docs-json`](http://localhost:3000/docs-json).

## Rotas

| Rota                        | Retorno                                       |
| --------------------------- | --------------------------------------------- |
| `GET /games`                | Lista de jogos com `slug`, `name` e `version` |
| `GET /games/:slug`          | Metadados de um jogo                          |
| `GET /games/:slug/download` | JSON com `url` e `expiresIn`, em segundos     |

Para experimentar, chame `GET /games/arrastar-formas/download` e abra a URL retornada. Ela aponta para o ZIP no RustFS e vale por cinco minutos. Slugs ou pacotes ausentes retornam `404`. Falhas de comunicação com o storage retornam `503` na rota de download.

## Organização

- O [controller](src/adapters/in/http/controllers/games.controller.ts) recebe HTTP e injeta as portas de entrada.
- Os [casos de uso](src/application/use-cases/games/) implementam essas portas. Eles dependem das interfaces `GameCatalogRepository` e `GameStorage`.
- Cada porta de entrada define os próprios tipos de entrada e saída no mesmo arquivo. Os DTOs HTTP ficam no adapter HTTP e documentam as respostas no Swagger.
- O [repositório JSON](src/adapters/out/persistence/json-game-catalog.repository.ts) lê o [catálogo](catalog.json) na raiz do projeto. Cada `storageKey` identifica um ZIP dentro do bucket.
- O [adapter S3](src/adapters/out/storage/s3-game.storage.ts) lê a configuração do RustFS, verifica se o ZIP existe e gera a URL assinada. O cliente baixa o ZIP direto do RustFS.
- O [GamesModule](src/infrastructure/modules/games.module.ts) liga portas e implementações. O `AppModule` importa o módulo.

## Validar

```bash
npm run build
npm test -- --runInBand
```

Os testes HTTP usam o catálogo local e simulam as respostas do storage. Para verificar o RustFS em execução, teste as URLs de download pelo Swagger.
