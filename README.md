# DevDesk

DevDesk é o frontend do projeto DevDesk, desenvolvido com React 19, Vite,
Tailwind CSS e Sass.

## Instalação

```bash
cd front-end
npm install
```

## Desenvolvimento

```bash
npm run dev
```

## Stack

- React 19
- React Router DOM
- Vite
- Tailwind CSS
- Sass

## Backend com MySQL

No diretório `back-end`, copie `.env.example` para `.env` e configure:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=devdesk
```

Crie o banco e a tabela executando o schema:

```bash
cd back-end
mysql -u root -p < database/schema.sql
```

Instale dependências e suba o backend:

```bash
cd back-end
npm install
npm start
```

Os testes HTTP atuais usam um pool falso em memória; execute:

```bash
cd back-end
npm test
```

Para validar a integração real com MySQL, configure `.env` com acesso válido,
execute o schema, suba o backend e teste:

```bash
cd back-end
npm start
```

Em outro terminal:

```bash
curl -X POST http://localhost:3000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{"title":"Teste MySQL","description":"Integração real","category":"Software","priority":"baixa"}'

curl http://localhost:3000/api/tickets
```
