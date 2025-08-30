# STech node Boilerplate

Boilerplate de projeto Node.js com Express, Prisma e Mysql (tudo em Docker).

## Como rodar

1. Instale as dependências:
   ```powershell
   npm install
   ```
2. Configure o banco de dados em `prisma/schema.prisma` e `.env`.
3. Inicie o servidor:
   ```powershell
   node index.js
   ```

## Rotas

- `GET /health`: Verifica o status da API.
