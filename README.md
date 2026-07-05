(# next-core-template

Projeto template Next.js com autenticação via NextAuth e Prisma.

**Visão Geral:**
- **Propósito:** Template Next.js (app router) com integração NextAuth (GitHub/Google) e Prisma + PostgreSQL.
- **Stack:** Next.js 16.x, React 19, NextAuth v5 (beta), Prisma 7.x, TailwindCSS 4, TypeScript.

**Scripts úteis:**
- **dev:** `npm run dev` — inicia o servidor de desenvolvimento Next.
- **build:** `npm run build` — faz o build da aplicação.
- **start:** `npm run start` — inicia a build em produção.
- **lint:** `npm run lint` — executa o ESLint.

**Dependências principais:**
- `next`, `react`, `react-dom`
- `next-auth` (autenticação)
- `@auth/prisma-adapter`, `@prisma/adapter-pg`, `@prisma/client`, `prisma` (ORM + adapter Postgres)
- `pg` (driver Postgres)
- `tailwindcss`, `framer-motion`

**Arquitetura e pontos importantes:**
- Autenticação: implementada com NextAuth em `src/lib/auth.js` e exposta via rota API em [src/app/api/auth/[...nextauth]/route.js](src/app/api/auth/[...nextauth]/route.js).
- Providers: GitHub e Google configurados; os segredos vêm de variáveis de ambiente.
- Adapter Prisma: `PrismaAdapter(prisma)` usado para persistência de contas/sessões em Postgres.
- Estratégia de sessão: `jwt` (definida em `src/lib/auth.js`).
- Prisma: generator direciona cliente para `src/generated/prisma` (veja `prisma/schema.prisma`). Migrações já presentes em `prisma/migrations`.

**Variáveis de ambiente necessárias:**
- `DATABASE_URL_teste` — connection string Postgres (usada em `src/lib/prisma.js`).
- `NEXTAUTH_SECRET` — segredo do NextAuth.
- `GITHUB_ID`, `GITHUB_SECRET` — credenciais GitHub OAuth.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` — credenciais Google OAuth.

**Estrutura relevante (resumo):**
- `src/app/` — rotas do Next (App Router).
	- `(auth)/signin`, `(auth)/signout`, `(auth)/register` — páginas de fluxo de autenticação.
	- `(dashboard)/` — área com layout protegido.
- `src/app/api/auth/[...nextauth]/route.js` — expõe handlers do NextAuth.
- `src/lib/auth.js` — configuração do NextAuth (providers, adapter, pages, session).
- `src/lib/prisma.js` — instancia `PrismaClient` com `PrismaPg` adapter e exporta `prisma`.
- `src/components/auth/SignInClient.tsx` — componente cliente de UI para login (Google/GitHub).
- `src/components/auth/AuthGuard.tsx` — server component que usa `auth()` para proteger rotas e redirecionar.
- `src/generated/prisma` — cliente Prisma gerado pelo generator do `schema.prisma`.

**Banco de dados / Prisma:**
- Modelo principal: `User`, `Account`, `Session`, `VerificationToken` (veja [prisma/schema.prisma](prisma/schema.prisma)).
- Para gerar o cliente Prisma (se necessário):

```bash
npx prisma generate
```

- Executar migrações (dev):

```bash
npx prisma migrate dev --name init --schema=prisma/schema.prisma
```

Observação: as migrations já existem em `prisma/migrations` — em produção prefira `npx prisma migrate deploy`.

**Primeiros passos (setup local):**

1. Instale dependências:

```bash
npm install
```

2. Defina variáveis de ambiente (exemplo `.env`):

```
DATABASE_URL_teste=postgresql://user:pass@host:5432/dbname
NEXTAUTH_SECRET=uma_chave_secreta
GITHUB_ID=...
GITHUB_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

3. Gere Prisma e migre (se necessário):

```bash
npx prisma generate
npx prisma migrate dev
```

4. Rode em modo de desenvolvimento:

```bash
npm run dev
```

**Pontos de atenção / recomendações:**
- Variável de conexão usada no projeto é `DATABASE_URL_teste` (não o nome padrão `DATABASE_URL`).
- Revisar `NEXTAUTH_SECRET` em produção e garantir HTTPS quando expor callbacks OAuth.
- O `prisma` é instanciado com um adapter `PrismaPg` e a string de conexão; confirme permissões e SSL conforme o ambiente.
- `next-auth` está em versão beta (conforme `package.json`), atente-se a breaking changes na atualização.

**Arquivos-chave para referência:**
- [package.json](package.json)
- [prisma/schema.prisma](prisma/schema.prisma)
- [src/lib/auth.js](src/lib/auth.js)
- [src/lib/prisma.js](src/lib/prisma.js)
- [src/app/api/auth/[...nextauth]/route.js](src/app/api/auth/[...nextauth]/route.js)
- [src/components/auth/SignInClient.tsx](src/components/auth/SignInClient.tsx)
- [src/components/auth/AuthGuard.tsx](src/components/auth/AuthGuard.tsx)