# Tênis Head

Catálogo digital para uma loja de tênis (streetwear/sneaker), com painel
administrativo completo. **Não há checkout nem pagamento no site**: o
cliente monta o carrinho, informa nome e telefone, e o site abre o
WhatsApp da loja com o pedido pré-formatado — a negociação e o fechamento
acontecem lá. Esse "pedido" também fica registrado no banco e aparece
num quadro Kanban no admin, pra loja acompanhar o funil.

Repositório: https://github.com/lucasrdt/tenis-head

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (que aqui roda sobre **Base UI**, não
  Radix — atenção a isso, ver "Gotchas" abaixo)
- **Zustand** — estado do carrinho, filtros do catálogo e do modal de quick view
- **Prisma 7** + **Supabase Postgres**
- **Supabase Storage** — upload de imagens de produtos e banners
- **NextAuth v5 (beta)** — login único do admin (Credentials + JWT)
- **Framer Motion** — scroll reveal e parallax da hero
- **@dnd-kit/core** — Kanban de pedidos no admin
- Deploy alvo: **Vercel** (ainda não publicado — essa é a próxima etapa)

⚠️ Next.js 16 e Prisma 7 são mais recentes que a maioria do conhecimento
"padrão" sobre esses frameworks — várias convenções mudaram (ver seção
"Gotchas de versão" abaixo antes de assumir comportamento do Next 14/15
ou Prisma 5/6).

## Como rodar localmente

### Pré-requisitos

- Node 20+
- Uma conta no [Supabase](https://supabase.com) (banco Postgres + Storage)

### 1. Instalar

```bash
npm install
```

### 2. Variáveis de ambiente

Copie `.env.example` e preencha. O projeto usa dois arquivos por convenção
do Next.js — **ambos são ignorados pelo git**:

- **`.env`** — só o que o Prisma CLI precisa ler diretamente (`DATABASE_URL`,
  `DIRECT_URL`). O Prisma carrega variáveis via `dotenv/config` em
  `prisma.config.ts`, que **só lê `.env`**, não `.env.local`.
- **`.env.local`** — todo o resto (`AUTH_SECRET`, `SUPABASE_URL`,
  `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_STORE_WHATSAPP_NUMBER`). O
  Next.js lê os dois arquivos automaticamente.

| Variável | Onde usar | De onde vem |
|---|---|---|
| `DATABASE_URL` | `.env` | Supabase → Project Settings → Connect → ORMs → Prisma (connection **pooled**, porta 6543) |
| `DIRECT_URL` | `.env` | Mesma tela, connection **direta** (porta 5432) — só migrations usam |
| `SUPABASE_URL` | `.env.local` | Supabase → Project Settings → API → Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | `.env.local` | Mesma tela → chave **service_role** (secreta — nunca vai pro client) |
| `AUTH_SECRET` | `.env.local` | Gerar com `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `NEXT_PUBLIC_STORE_WHATSAPP_NUMBER` | `.env.local` | Número real da loja (só dígitos, com DDI+DDD) |

### 3. Banco de dados

```bash
npx prisma migrate dev    # aplica o schema no banco Supabase
npx prisma generate       # gera o client (roda automático no migrate, mas por garantia)
```

Popular com dados de exemplo (18 produtos + 2 banners):

```bash
npx prisma db seed
```

Criar o usuário admin (upsert — seguro rodar de novo):

```bash
ADMIN_SEED_EMAIL="seu@email.com" ADMIN_SEED_PASSWORD="sua-senha" npx tsx prisma/seed-admin.ts
```

### 4. Bucket de imagens

O Storage precisa de um bucket público chamado `site-images` (pastas
`products/` e `banners/` dentro dele, criadas automaticamente no primeiro
upload). Se o projeto Supabase for novo, crie o bucket pelo dashboard
(Storage → New bucket → público) ou via `supabase.storage.createBucket()`
com a service_role key.

### 5. Rodar

```bash
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (login com o que você criou no passo 3)

### Outros comandos

- `npm run build` / `npm run start` — build e serve de produção
- `npm run lint` — ESLint
- `npx prisma studio` — navegar no banco visualmente

## Estrutura do projeto

```
app/
  page.tsx              # home pública (Server Component, busca produtos+banners)
  layout.tsx             # layout raiz — também busca produtos p/ o quick view global
  admin/
    login/                # login público (fora do grupo protegido)
    (protected)/           # tudo aqui exige sessão — layout reverifica auth()
      page.tsx              # dashboard (produtos ativos, estoque baixo)
      produtos/              # CRUD de produtos (form, upload de imagem, tamanhos)
      banners/                # CRUD dos banners da hero
      pedidos/                 # Kanban de pedidos (dnd-kit)
      financeiro/               # receita/despesa/lucro + CRUD de despesas
  api/auth/[...nextauth]/  # route handler do NextAuth

components/
  site/       # componentes da landing pública
  admin/      # componentes compartilhados do admin (ex: gráfico financeiro)
  ui/         # shadcn/ui (gerados, não editar à mão salvo necessidade)

lib/
  auth.ts               # config do NextAuth
  db.ts                  # client Prisma singleton (com driver adapter)
  storage.ts              # upload/delete no Supabase Storage
  whatsapp.ts               # geração da mensagem + link wa.me
  data-access/               # camada de leitura (products, banners, orders, finance)
  store/                       # Zustand: carrinho, filtros, quick view
  actions/                      # Server Actions públicas (ex: criar pedido)
  types.ts                       # tipos "view model" usados pelo front (não os do Prisma direto)

prisma/
  schema.prisma
  seed.ts        # popula produtos + banners de exemplo
  seed-admin.ts    # cria/atualiza o usuário admin
```

## Modelo de dados (visão geral)

- **Product** → `ProductImage[]`, `ProductSize[]` (estoque por tamanho,
  **só informativo** — o site nunca debita sozinho, a loja atualiza
  manualmente)
- **Banner** — banners da hero, imagem opcional (usa gradiente placeholder
  enquanto não tem foto)
- **AdminUser** — login único, sem sistema de roles
- **Order** → `OrderItem[]` — criado quando o cliente finaliza no WhatsApp.
  `OrderItem` guarda um **snapshot** de nome/marca/preço do produto (não só
  a referência), porque o produto pode ser editado ou excluído depois e o
  histórico do pedido não pode mudar retroativamente
- **Expense** — despesas lançadas manualmente pela loja no módulo financeiro

## Decisões de arquitetura que valem conhecer

- **Sem checkout real.** O "pedido" no banco existe pra dar visibilidade
  à loja (Kanban, financeiro), mas quem fecha a venda é o WhatsApp. Não há
  gateway de pagamento em lugar nenhum.
- **`proxy.ts` só faz redirect otimista.** A autenticação de verdade é
  reverificada dentro do layout `admin/(protected)/layout.tsx` (chama
  `auth()` de novo) e dentro de toda Server Action que mexe em dados do
  admin — nunca confie só no proxy.
- **A home (`/`) é estática** — os dados são buscados só no build. Toda
  Server Action que muda produto/banner chama `revalidatePath("/")` pra
  refletir no site sem precisar de rebuild. Se você adicionar uma nova
  mutação, não esqueça disso.
- **`OrderItem.unitPrice`/`totalAmount` são recalculados no servidor**
  (`lib/actions/create-order.ts`), nunca confiando no total que vem do
  client.
- **`isSale` é derivado**, não é um toggle manual — vira `true`
  automaticamente quando `salePrice` é preenchido no form de produto.
- **Cor de fundo dos cards sem foto** (`lib/color-from-id.ts`) é derivada
  do id do produto/banner via hash, não armazenada — assim que a foto
  real é enviada, o gradiente some sozinho.
- **Lenis (smooth scroll) foi avaliado e descartado.** O projeto tem muitos
  Dialogs/Sheets (carrinho, quick view, detalhe de pedido, forms do admin)
  que exigiriam `lenis.stop()/start()` coordenado em cada um — risco de bug
  de scroll maior que o ganho estético. Ficou só com scroll nativo +
  Framer Motion pros reveals.

## Gotchas de versão (Next.js 16 / Prisma 7 / Base UI)

Esses pontos já surpreenderam durante o desenvolvimento — vale ler antes
de mexer em algo relacionado:

- **`proxy.ts`, não `middleware.ts`.** Renomeado no Next 16 (mesma
  mecânica). Roda em runtime **Node.js por padrão** agora (não Edge-only
  como versões antigas).
- **Server Actions rodam uma por vez por client** — não dispare duas em
  paralelo (`Promise.all` de duas `"use server"`) do lado do cliente.
- **Body de Server Action tem limite de 1MB por padrão** — por isso o
  upload de imagem vai por `FormData` num Route/Server Action já preparado
  pra isso, mas se algo crescer, é `serverActions.bodySizeLimit` em
  `next.config.ts`.
- **`cookies()`, `headers()`, `params`, `searchParams` são todos async.**
- **Prisma não lê mais `DATABASE_URL` sozinho.** O gerador novo
  (`"prisma-client"`, não `"prisma-client-js"`) usa compilador WASM e
  exige um **driver adapter** explícito — por isso `lib/db.ts` monta um
  `PrismaPg` manualmente. Sem isso, `new PrismaClient()` nem compila.
- **`prisma.config.ts` substitui o bloco `datasource { url }`** do
  schema — é ele que aponta pro `.env`.
- **shadcn/ui aqui roda sobre Base UI, não Radix.** Diferenças reais que já
  pegaram:
  - `asChild` não existe → usa prop `render={<Componente />}`
  - Um `Button` usado como `render` de outra coisa (ex: `<Link>`) precisa
    de `nativeButton={false}`, senão o Base UI reclama (warning real, não
    cosmético) porque o elemento renderizado não é um `<button>` nativo
  - `Select`'s `SelectValue` não mostra o label automaticamente — precisa
    de `children` como função `(value) => label`
- **Cache Components (`use cache`) está desligado** — `fetch`/Prisma se
  comportam como Next 15 (dinâmico por padrão, sem cache implícito).

## Testes

Não há suíte automatizada formal. A verificação até agora foi manual +
scripts Playwright ad-hoc (não versionados) rodados durante o
desenvolvimento pra confirmar cada fluxo ponta a ponta. Se for adicionar
testes de verdade, o fluxo do carrinho (`createOrder` +
`buildWhatsAppUrl`) e o Kanban de pedidos são os pontos mais valiosos pra
cobrir primeiro.

## Status do projeto

| Fase | O que é | Status |
|---|---|---|
| 0 | Setup do projeto | ✅ |
| 1 | Landing com dados mockados | ✅ |
| 2 | Banco de dados real (Supabase + Prisma) | ✅ |
| 3 | Autenticação do admin | ✅ |
| 4 | CRUD do admin (produtos, banners, upload de imagem) | ✅ |
| 5 | Captura de pedidos no carrinho + Kanban | ✅ |
| 6 | Módulo financeiro (receita, despesas, lucro) | ✅ |
| 7 | Polish visual, animações, responsividade mobile | ✅ |
| 8 | Deploy (Vercel) | ⏳ próxima etapa |

O repositório está no GitHub mas **ainda não tem deploy publicado**. As
variáveis de ambiente acima (mais os secrets reais) vão precisar ser
configuradas na Vercel na hora do deploy — nada disso é versionado.
