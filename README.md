# Farmácia Comunitária — Projeto

Este repositório contém um sistema simples para gerenciar uma farmácia comunitária: backend REST em TypeScript (Express + Prisma + MySQL) e um frontend estático (HTML/CSS/JS) para demonstração.

Resumo rápido
- Backend: TypeScript, Express, Prisma (MySQL), JWT para autenticação.
- Frontend: arquivos estáticos em `frontend/` (login, dashboard, assets/js).
- Docker: `docker-compose.yml` para subir MySQL e backend em containers.

Pré-requisitos
- Node.js (>= 18) e npm (para rodar localmente sem Docker)
- Docker & Docker Compose (para rodar em containers)

Estrutura do projeto
- `backend/` — código do servidor (TypeScript)
  - `src/` — controllers, services, repositories, middlewares, rotas
  - `prisma/` — `schema.prisma` e `seed.ts` (seed inicial do admin)
  - `Dockerfile`, `docker-compose.yml` — para rodar com Docker
- `frontend/` — páginas estáticas (`index.html`, `dashboard.html`) e `assets/` (JS/CSS)

Instalação & execução (modo desenvolvimento)

1) Backend (local, sem Docker)

```bash
cd backend
npm install
cp .env.example .env
# editar .env para configurar DATABASE_URL, JWT_SECRET, PORT
npx prisma migrate dev --name init
# popular admin inicial
npx ts-node prisma/seed.ts
npm run dev
```

2) Rodando com Docker (recomendado para testes rápidos)

```bash
# na raiz do projeto
docker-compose up -d --build
# backend disponível em http://localhost:3000
# Health check: http://localhost:3000/api/health
```

Observações importantes:
- O `seed.ts` do Prisma cria um usuário admin padrão: `nome=admin`, `senha=admin`.
- O `docker-compose.yml` usado aqui define credenciais de exemplo (ex.: `MYSQL_ROOT_PASSWORD: root123`). Em produção troca-las por variáveis de ambiente seguras.

Autenticação
- Login: `POST /api/auth/login` com JSON `{ "nome": "admin", "senha": "admin" }` retorna `{ token, user }`.
- O frontend salva `token` e `user` em `localStorage` e usa o token no header `Authorization: Bearer <token>` para rotas protegidas.
- Middleware `authenticate` valida o JWT e popula `req.user`; `requireAdmin` exige `isAdmin`.

População de dados para testes
- Para popular apenas o admin use `npx ts-node prisma/seed.ts`.
- Se quiser popular com muitos registros para testes locais, crie/execute um script de seed adicional que utilize o Prisma Client (ex.: `prisma/seed-populate.js`). Tome cuidado ao commitar scripts com dados sensíveis.

Testes manuais úteis
- Testar login (PowerShell):

```powershell
Invoke-RestMethod -Uri 'http://localhost:3000/api/auth/login' -Method Post -Headers @{ 'Content-Type' = 'application/json' } -Body '{"nome":"admin","senha":"admin"}' | ConvertTo-Json
```

- Listar tabelas no container MySQL:

```bash
docker exec -i farmacia_mysql mysql -uroot -proot123 -e "SHOW TABLES;" farmacia_db
```

Segurança e boas práticas
- Nunca comitar secrets (senhas, JWT secrets, DATABASE_URL) em repositórios públicos.
- Use um `.env.example` com placeholders e configure `.env` localmente.
- Rotacione a senha do admin e defina uma `JWT_SECRET` forte antes de expor o serviço.

Próximos passos sugeridos
- Implementar um script de seed idempotente controlado por variável de ambiente.
- Adicionar testes automatizados de integração para endpoints críticos (auth, pacientes, receitas).
- Usar ferramentas como Docker Secrets / HashiCorp Vault para segredos em produção.

Onde procurar código relevante
- Autenticação: `backend/src/controllers/auth.controller.ts`, `backend/src/services/auth.service.ts`, `backend/src/middlewares/auth.middleware.ts`.
- Rotas: `backend/src/routes/*.ts`.
- Seed: `backend/prisma/seed.ts`.
- Frontend entry: `frontend/index.html` (login) e `frontend/dashboard.html`.


