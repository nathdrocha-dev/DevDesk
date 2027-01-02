```markdown
# DevDesk

Sistema web de gerenciamento de chamados de suporte técnico, desenvolvido como projeto prático de portfólio para aplicar conceitos de desenvolvimento frontend, criação de APIs REST e organização de aplicações web.

> **Status do projeto:** em desenvolvimento. O backend já possui endpoints para consultar e cadastrar chamados, além de validações e testes automatizados. No estado atual, os chamados são armazenados temporariamente em memória; a integração com MySQL está planejada e ainda precisa ser implementada.

## Visão geral

O DevDesk tem como objetivo centralizar o registro e o acompanhamento de solicitações de suporte técnico. A aplicação apresenta uma interface para visualizar chamados, consultar seus detalhes e registrar novas solicitações, enquanto o backend disponibiliza uma API REST para operações com os dados.

O projeto está sendo construído em etapas, priorizando código organizado, validação de dados, tratamento de erros e testes antes da inclusão de funcionalidades mais avançadas.

## Funcionalidades

### Implementadas ou disponíveis na versão atual

- Dashboard com indicadores de chamados por status e visualização de chamados recentes.
- Listagem de chamados e recursos de filtragem disponíveis na interface.
- Formulário para abertura de um novo chamado.
- Página para consultar os detalhes de um chamado.
- API REST com operações para listar, consultar por identificador e cadastrar chamados.
- Validação de campos e dos valores aceitos para categoria, prioridade e status.
- Tratamento centralizado de erros no backend.
- Testes automatizados para endpoints e validações do backend.

### Em desenvolvimento ou planejadas

- Persistência dos dados em banco de dados MySQL.
- Atualização do status dos chamados por meio da API.
- Expansão dos testes e validação integrada entre frontend e backend.
- Documentação completa da API e instruções de configuração.

> Algumas opções de navegação da interface podem representar áreas ainda não implementadas. A disponibilidade de funcionalidades deve ser conferida na versão atual do código.

## Tecnologias

### Frontend

- **React** — construção da interface baseada em componentes.
- **Vite** — servidor de desenvolvimento e ferramenta de build.
- **React Router** — navegação entre páginas.
- **JavaScript (JSX)** — lógica e componentes da interface.
- **Tailwind CSS e Sass** — estilos da aplicação.
- **Fetch API** — comunicação HTTP com a API, nos pontos em que a integração está configurada.

### Backend

- **Node.js** — ambiente de execução JavaScript.
- **Express** — criação do servidor e das rotas HTTP.
- **dotenv** — carregamento de variáveis de ambiente.
- **Nodemon** — reinicialização automática do servidor durante o desenvolvimento.
- **node:test** — execução dos testes automatizados com o test runner nativo do Node.js.

### Banco de dados

- **MySQL** — planejado para persistência dos chamados. A conexão e as consultas ainda precisam ser implementadas; portanto, os dados atuais são mantidos em memória e podem ser perdidos quando o processo é reiniciado.

## Estrutura do projeto

A estrutura abaixo resume os diretórios e arquivos principais da versão atual. Arquivos auxiliares podem existir além dos listados.

```text
DevDesk/
├── front-end/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── Sidebar.jsx
│   │   ├── context/
│   │   │   └── TicketsContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── NewTicket.jsx
│   │   │   ├── TicketDetails.jsx
│   │   │   └── Tickets.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── ...
├── back-end/
│   ├── data/
│   │   └── tickets.js
│   ├── routes/
│   │   └── ticketRoutes.js
│   ├── src/
│   │   ├── constants/
│   │   │   └── tickets.constants.js
│   │   ├── controllers/
│   │   │   └── tickets.controller.js
│   │   ├── errors/
│   │   │   └── AppError.js
│   │   ├── middlewares/
│   │   │   └── errorHandler.js
│   │   ├── services/
│   │   │   └── tickets.service.js
│   │   └── validators/
│   │       └── tickets.validator.js
│   ├── test/
│   │   └── server.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md

```

### Responsabilidade das principais áreas

* `front-end/src/components/`: componentes reutilizáveis da interface.
* `front-end/src/context/`: contexto para compartilhar dados de chamados entre componentes.
* `front-end/src/pages/`: páginas principais da aplicação.
* `back-end/routes/`: definição das rotas HTTP.
* `back-end/src/controllers/`: tratamento das requisições e respostas.
* `back-end/src/services/`: regras de negócio relacionadas aos chamados.
* `back-end/src/validators/`: validação dos dados recebidos pela API.
* `back-end/src/middlewares/`: funções intermediárias, incluindo o tratamento de erros.
* `back-end/src/constants/`: valores fixos usados pelo domínio de chamados.
* `back-end/src/errors/`: classe de erro da aplicação.
* `back-end/data/`: dados temporários usados pela versão atual.
* `back-end/test/`: testes automatizados do backend.

## Requisitos

Antes de executar o projeto, instale:

* [Node.js](https://nodejs.org/) — de preferência uma versão LTS compatível com as dependências.
* npm, normalmente instalado junto com o Node.js.
* Git, caso queira clonar o repositório.

A integração com MySQL ainda não está ativa na versão atual. Por isso, não é necessário configurar um servidor MySQL para executar os recursos que usam os dados em memória.

## Instalação

Clone o repositório e entre na pasta do projeto:

```bash
git clone [https://github.com/nathdrocha-dev/DevDesk.git](https://github.com/nathdrocha-dev/DevDesk.git)
cd DevDesk

```

Instale as dependências do backend:

```bash
cd back-end
npm install

```

Em outro terminal, instale as dependências do frontend:

```bash
cd front-end
npm install

```

## Variáveis de ambiente

O backend inclui o arquivo `back-end/.env.example` como modelo de configuração:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=devdesk

```

Para criar um arquivo local de configuração, copie `.env.example` para `.env` dentro da pasta `back-end`.

No Windows PowerShell:

```powershell
Copy-Item .env.example .env

```

No Linux ou macOS:

```bash
cp .env.example .env

```

### Descrição das variáveis

| Variável | Finalidade |
| --- | --- |
| `PORT` | Porta em que o servidor backend será iniciado. |
| `DB_HOST` | Endereço do servidor MySQL. |
| `DB_PORT` | Porta do MySQL, normalmente `3306`. |
| `DB_USER` | Usuário de acesso ao banco de dados. |
| `DB_PASSWORD` | Senha do usuário do banco de dados. |
| `DB_NAME` | Nome do banco de dados utilizado pelo projeto. |

**Importante:** atualmente, as variáveis `DB_*` documentam a configuração prevista para a integração futura com MySQL. Como essa integração ainda não foi implementada, preencher essas variáveis não ativa a persistência no banco. Não publique seu arquivo `.env` nem compartilhe credenciais reais.

## Como executar

Abra dois terminais no VS Code ou em outro terminal de sua preferência.

### 1. Iniciar o backend

```bash
cd back-end
npm run dev

```

O servidor deve iniciar na porta configurada, usando `3000` como valor padrão no arquivo de exemplo. Se o script `dev` não estiver disponível no `package.json` da sua versão, confira os scripts configurados nesse arquivo antes de executar o servidor.

A rota raiz (`/`) pode ser utilizada para verificar se a API está respondendo. Com o servidor local na porta padrão, acesse:

[http://localhost:3000](http://localhost:3000)

### 2. Iniciar o frontend

Em outro terminal:

```bash
cd front-end
npm run dev

```

O Vite exibirá no terminal o endereço local da interface, normalmente:

[http://localhost:5173](http://localhost:5173)

Use o endereço exibido pelo Vite caso a porta padrão esteja ocupada.

## Testes e build

### Testes do backend

Na pasta `back-end`, execute:

```bash
npm test

```

Os testes utilizam o test runner nativo `node:test`. Eles verificam, entre outros cenários, respostas dos endpoints, consulta de chamados, cadastro e validações de requisições.

### Build do frontend

Na pasta `front-end`, execute:

```bash
npm run build

```

Esse comando verifica se o frontend pode ser compilado para produção. Para visualizar a versão compilada localmente, confira se o projeto possui um script `preview` e execute `npm run preview`.

## API REST

Os endpoints implementados na versão atual são:

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/` | Verifica se o servidor está respondendo. |
| `GET` | `/api/tickets` | Lista os chamados. |
| `GET` | `/api/tickets/:id` | Consulta um chamado pelo identificador. |
| `POST` | `/api/tickets` | Cadastra um novo chamado. |

O prefixo `/api/tickets` deve ser confirmado no arquivo de rotas caso seja alterado durante o desenvolvimento.

### Exemplo de cadastro

Exemplo de corpo JSON para `POST /api/tickets`:

```json
{
  "title": "Computador sem acesso à internet",
  "description": "O computador não consegue acessar a rede.",
  "category": "Rede",
  "priority": "alta"
}

```

Os campos e valores aceitos são validados pela API. As categorias e prioridades disponíveis estão definidas em `back-end/src/constants/tickets.constants.js`; consulte esse arquivo para verificar os valores válidos da versão atual.

## Observações e limitações atuais

* Os dados dos chamados ficam em memória; ao reiniciar o backend, os novos registros não são preservados.
* A integração com MySQL ainda precisa ser desenvolvida.
* As operações de atualização de status, edição e exclusão não fazem parte do conjunto de operações implementadas nesta versão.
* Algumas áreas de navegação do frontend podem estar em construção.
* A disponibilidade dos testes e scripts depende da versão atual dos arquivos `package.json`.

## Objetivos de desenvolvimento

As próximas etapas previstas para o projeto incluem:

1. Executar e revisar os testes automatizados e o build do frontend.
2. Integrar o backend ao MySQL e substituir o armazenamento em memória por consultas ao banco.
3. Ampliar os testes para cobrir a persistência e os cenários de erro.
4. Implementar a atualização do status dos chamados.
5. Atualizar a documentação da API e as instruções de configuração.

## Objetivo do projeto

O DevDesk é desenvolvido como projeto de estudo e portfólio, com foco em praticar desenvolvimento web full-stack, organização de código, APIs REST, validação, testes e persistência de dados.

## Autor

**Nathan David**

* GitHub: [@nathdrocha-dev](https://github.com/nathdrocha-dev)
* Repositório: [nathdrocha-dev/DevDesk](https://www.google.com/search?q=https://github.com/nathdrocha-dev/DevDesk)

```

```