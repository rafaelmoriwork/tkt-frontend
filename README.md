# TKT — Frontend

Este repositório é o frontend do **TKT**, uma plataforma de venda de ingressos para eventos: loja pública para comprar ingressos e área administrativa para gerenciar ingressos, clientes e usuários.

Projeto de **portfólio**, feito para estudo e demonstração.

**Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS e shadcn/ui.

## Como rodar com Docker

1. Crie o arquivo `.env`:

   ```bash
   cp .env.example .env
   ```

2. Suba o container:

   ```bash
   # Produção
   docker compose up --build -d

   # Desenvolvimento (hot reload)
   docker compose --profile dev up --build frontend-dev -d
   ```

3. Acesse http://localhost:3000. A porta pode ser alterada em `FRONTEND_PORT` no `.env`.

Para parar: `docker compose --profile dev down`.
