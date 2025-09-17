# 📦 API de Produtos (Next.js App Router)

Projeto de estudo com **Next.js 15 (App Router)**, implementando uma API REST **simples** de produtos, sem persistência de dados (mocks fixos em memória).

---

## 🚀 Tecnologias

- [Next.js 15](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)

---

## 📂 Estrutura

app/
└─ api/
└─ products/
├─ route.ts # GET (listar) e POST (criar)
└─ [id]/
└─ route.ts # GET (detalhar), PATCH (atualizar), DELETE (remover)

yaml
Copiar código

---

## ⚙️ Como rodar o projeto

1. Instale as dependências:

```bash
pnpm install
# ou npm install / yarn install
Rode o servidor de desenvolvimento:

bash
Copiar código
pnpm dev
Acesse no navegador ou no Insomnia:

bash
Copiar código
http://localhost:3000/api/products

📡 Endpoints disponíveis
🔹 Listar produtos
GET /api/products

🔹 Criar produto
POST /api/products

🔹 Buscar por ID
GET /api/products/:id

🔹 Atualizar produto
UPDATE /api/products/:id

🔹 Remover produto
DELETE /api/products/:id

### OBS: 

 - Cada requisição GET sempre retorna os mesmos mocks.

- O POST, PATCH e DELETE apenas simulam as operações, retornando a resposta como se fosse real.

🎯 Objetivo
Esse projeto é apenas para treinar APIs no Next.js e testar requisições no Insomnia ou Postman.
Pode ser evoluído depois para usar persistência em memória ou banco de dados real.