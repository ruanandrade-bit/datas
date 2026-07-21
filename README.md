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

### 1. Backend → Render (banco incluso, quase automático)

O `render.yaml` já cria o banco Postgres, conecta a API a ele, aplica a migração e carrega os dados iniciais sozinho.

1. Entre em https://dashboard.render.com → **New** → **Blueprint**.
2. Conecte o repositório `datas-time` (autorize o GitHub do Render se pedir).
3. Clique em **Apply**. O Render cria o banco `team-dates-db` e a API `team-dates-api`.
4. Espere ficar **Live** e copie a URL da API (ex: `https://team-dates-api.onrender.com`).

Não precisa configurar nenhuma variável de ambiente — o `DATABASE_URL` é conectado automaticamente.

⚠️ Dois pontos do plano gratuito do Render: (a) o banco grátis é **apagado após ~30 dias** — bom pra ver funcionando, mas não é permanente; (b) a API "dorme" após um tempo sem uso, então a primeira visita depois disso pode levar 30–60s (o site mostra um aviso de "acordando o servidor").

### 2. Frontend → Vercel

1. Entre em https://vercel.com/new e importe o repositório `datas-time`.
2. Em **Root Directory**, selecione `frontend`.
3. Em **Environment Variables**, adicione `VITE_API_URL` com a URL da API do Render (do passo anterior).
4. Clique em **Deploy** e abra a URL que a Vercel gerar.

## Estrutura

```
backend/    API REST (Express + Prisma) — CRUD de membros
frontend/   Interface (React + Vite + Tailwind)
legacy/     Versão antiga em arquivo único (referência)
render.yaml Blueprint de deploy do backend no Render
```
