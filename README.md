# 📅 Datas do Time

Calendário do time — aniversários, admissões e datas comemorativas profissionais. Antes era um único arquivo HTML com dados salvos no `localStorage` do navegador; agora é um app de verdade com frontend (React) e backend (API + banco de dados) separados, prontos para deploy.

- `frontend/` — React + Vite + TypeScript + Tailwind CSS. Deploy: **Vercel**.
- `backend/` — Node.js + Express + Prisma. Deploy: **Render**.
- Banco de dados: **PostgreSQL no Neon** (grátis, sem expiração).
- `legacy/index.html` — versão antiga de arquivo único, mantida só como referência histórica.

## Rodando localmente

### 1. Criar um banco Postgres grátis no Neon

1. Crie uma conta em https://neon.tech (tem plano grátis).
2. Crie um projeto novo — pode chamar de "team-dates-dev".
3. Copie a **connection string pooled** (a que tem `-pooler` no nome do host), algo como:
   ```
   postgresql://usuario:senha@ep-xxxx-pooler.regiao.aws.neon.tech/dbname?sslmode=require
   ```

Recomendado: crie **dois** projetos Neon — um para desenvolvimento local e outro para produção (o de produção só é usado pelas variáveis de ambiente do Render, nunca no seu computador).

### 2. Backend

```bash
cd backend
cp .env.example .env
# edite .env e cole sua DATABASE_URL do Neon (a de desenvolvimento)
npm install
npm run migrate:dev   # cria a tabela "members"
npm run seed          # popula os 13 membros iniciais
npm run dev           # API em http://localhost:4000
```

### 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev   # http://localhost:5173 (já vem configurado para chamar http://localhost:4000)
```

Abra http://localhost:5173 — a lista deve carregar direto do banco de dados.

## Deploy

### Backend → Render

1. Suba este repositório para o GitHub (se ainda não estiver).
2. No [dashboard do Render](https://dashboard.render.com), crie um **Blueprint** apontando para o repositório — ele vai ler o `render.yaml` da raiz automaticamente. Ou crie manualmente um **Web Service** com:
   - Root Directory: `backend`
   - Build Command: `npm install && npx prisma generate && npx prisma migrate deploy && npm run build`
   - Start Command: `node dist/index.js`
   - Health Check Path: `/api/health`
3. Configure as variáveis de ambiente no Render:
   - `DATABASE_URL` → connection string **pooled** do Neon de **produção** (crie um projeto Neon separado do de desenvolvimento).
   - `CORS_ORIGIN` → a URL do frontend na Vercel (ex: `https://seu-projeto.vercel.app`).
   - `NODE_ENV` → `production`.
4. Depois do primeiro deploy, rode o seed uma vez (Render Shell ou `psql` direto no Neon) para popular os membros iniciais.

⚠️ No plano gratuito do Render, o serviço "dorme" após um tempo sem uso — a primeira requisição depois disso pode demorar de 30 a 60 segundos (o frontend já mostra um aviso de "acordando o servidor" nesse caso).

### Frontend → Vercel

1. Importe o repositório no [Vercel](https://vercel.com/new).
2. Root Directory: `frontend` (o `vercel.json` já configura build/output).
3. Variável de ambiente `VITE_API_URL` → a URL pública do backend no Render (ex: `https://team-dates-api.onrender.com`).
4. Deploy.

## Estrutura

```
backend/    API REST (Express + Prisma) — CRUD de membros
frontend/   Interface (React + Vite + Tailwind)
legacy/     Versão antiga em arquivo único (referência)
render.yaml Blueprint de deploy do backend no Render
```
