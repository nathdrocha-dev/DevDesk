const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const databasePath = require.resolve("../src/database");
const seededTickets = [
  {
    id: 1,
    title: "Computador sem acesso à internet",
    description: "O computador não consegue acessar a rede.",
    category: "Rede",
    priority: "alta",
    status: "aberto",
    createdAt: "2026-12-22T09:15:00.000Z",
    requester: "Ana Souza",
  },
  {
    id: 2,
    title: "Impressora não funciona",
    description: "A impressora não está respondendo aos comandos.",
    category: "Hardware",
    priority: "media",
    status: "em_andamento",
    createdAt: "2026-12-21T14:40:00.000Z",
    requester: "Carlos Lima",
  },
  {
    id: 3,
    title: "Instalação de software",
    description: "Solicitação de instalação de um programa.",
    category: "Software",
    priority: "baixa",
    status: "finalizado",
    createdAt: "2026-12-20T11:05:00.000Z",
    requester: "Mariana Costa",
  },
];

const fakePool = {
  async query(sql, values) {
    if (sql.includes("WHERE id = ?")) {
      const ticket = seededTickets.find((item) => item.id === values[0]);
      return [ticket ? [{ ...ticket }] : []];
    }

    return [seededTickets.map((ticket) => ({ ...ticket }))];
  },
  async execute(sql, values) {
    const id =
      seededTickets.reduce(
        (currentMax, ticket) => Math.max(currentMax, ticket.id),
        0,
      ) + 1;
    seededTickets.unshift({
      id,
      title: values[0],
      description: values[1],
      category: values[2],
      priority: values[3],
      status: values[4],
      createdAt: values[5],
      requester: values[6],
    });
    return [{ insertId: id }];
  },
};

require.cache[databasePath] = {
  id: databasePath,
  filename: databasePath,
  loaded: true,
  exports: fakePool,
};

const app = require("../server");

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve, reject) => {
    server = app.listen(0, "127.0.0.1", resolve);
    server.once("error", reject);
  });

  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });
});

function get(path) {
  return new Promise((resolve, reject) => {
    http
      .get(`${baseUrl}${path}`, (response) => {
        let body = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          body += chunk;
        });
        response.on("end", () => {
          let parsedBody;
          try {
            parsedBody = JSON.parse(body);
          } catch {
            reject(
              new Error(
                `Resposta não JSON (HTTP ${response.statusCode}): ${body}`,
              ),
            );
            return;
          }
          resolve({
            status: response.statusCode,
            body: parsedBody,
          });
        });
      })
      .on("error", reject);
  });
}

function post(path, body) {
  return new Promise((resolve, reject) => {
    const payload = typeof body === "string" ? body : JSON.stringify(body);
    const request = http.request(
      `${baseUrl}${path}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (response) => {
        let responseBody = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          responseBody += chunk;
        });
        response.on("end", () => {
          let parsedBody;
          try {
            parsedBody = JSON.parse(responseBody);
          } catch {
            reject(
              new Error(
                `Resposta não JSON (HTTP ${response.statusCode}): ${responseBody}`,
              ),
            );
            return;
          }
          resolve({
            status: response.statusCode,
            body: parsedBody,
          });
        });
      },
    );

    request.on("error", reject);
    request.write(payload);
    request.end();
  });
}

test("GET / retorna status online", async () => {
  const response = await get("/");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, {
    message: "Bem-vindo à API do DevDesk!",
    status: "online",
  });
});

test("GET /api/tickets retorna os três chamados", async () => {
  const response = await get("/api/tickets");

  assert.equal(response.status, 200);
  const ids = response.body.map((ticket) => ticket.id);
  assert.equal(ids.includes(1), true);
  assert.equal(ids.includes(2), true);
  assert.equal(ids.includes(3), true);
});

test("GET /api/tickets/1 retorna o chamado existente", async () => {
  const response = await get("/api/tickets/1");

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, {
    id: 1,
    title: "Computador sem acesso à internet",
    description: "O computador não consegue acessar a rede.",
    category: "Rede",
    priority: "alta",
    status: "aberto",
    createdAt: "2026-12-22T09:15:00.000Z",
    requester: "Ana Souza",
  });
});

test("GET /api/tickets/999 retorna 404", async () => {
  const response = await get("/api/tickets/999");

  assert.equal(response.status, 404);
  assert.deepEqual(response.body, { message: "Chamado não encontrado" });
});

test("ids inválidos retornam 400", async () => {
  for (const id of ["1abc", "1.9", "0", "01", "0x10"]) {
    const response = await get(`/api/tickets/${id}`);

    assert.equal(response.status, 400);
    assert.deepEqual(response.body, { message: "Id de chamado inválido" });
  }
});

test("id maior que Number.MAX_SAFE_INTEGER retorna 400", async () => {
  const response = await get("/api/tickets/9007199254740992");

  assert.equal(response.status, 400);
  assert.deepEqual(response.body, { message: "Id de chamado inválido" });
});

test("POST /api/tickets cria um chamado", async () => {
  const response = await post("/api/tickets", {
    title: "Configurar novo acesso",
    description: "Criar acesso para um colaborador.",
    category: "Acesso",
    priority: "media",
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.title, "Configurar novo acesso");
  assert.equal(response.body.description, "Criar acesso para um colaborador.");
  assert.equal(response.body.category, "Acesso");
  assert.equal(response.body.priority, "media");
  assert.equal(response.body.status, "aberto");
  assert.equal(response.body.requester, "Usuário");
  assert.equal(typeof response.body.id, "number");
  assert.equal(typeof response.body.createdAt, "string");

  const createdTicket = await get(`/api/tickets/${response.body.id}`);
  assert.equal(createdTicket.status, 200);
  assert.equal(createdTicket.body.title, "Configurar novo acesso");
  assert.equal(createdTicket.body.status, "aberto");
  assert.equal(createdTicket.body.requester, "Usuário");
});

test("POST /api/tickets descarta status permitido", async () => {
  const response = await post("/api/tickets", {
    title: "Status permitido",
    description: "Teste de descarte do status.",
    category: "Outro",
    priority: "baixa",
    status: "finalizado",
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.status, "aberto");
});

test("POST /api/tickets rejeita campos obrigatórios faltando", async () => {
  const response = await post("/api/tickets", {
    title: "Chamado sem descrição",
    category: "Software",
    priority: "baixa",
  });

  assert.equal(response.status, 400);
  assert.deepEqual(response.body, {
    message: "Campos obrigatórios: title, description, category, priority",
  });

  const blankTitleResponse = await post("/api/tickets", {
    title: "   ",
    description: "Descrição",
    category: "Software",
    priority: "baixa",
  });

  assert.equal(blankTitleResponse.status, 400);
  assert.deepEqual(blankTitleResponse.body, {
    message: "Campos obrigatórios: title, description, category, priority",
  });
});

test("POST /api/tickets rejeita valores inválidos", async () => {
  const invalidPayloads = [
    {
      title: "Categoria inválida",
      description: "Teste",
      category: "rede",
      priority: "baixa",
      expectedMessage: "Categoria inválida",
    },
    {
      title: "Prioridade inválida",
      description: "Teste",
      category: "Rede",
      priority: "urgente",
      expectedMessage: "Prioridade inválida",
    },
    {
      title: "Status inválido",
      description: "Teste",
      category: "Rede",
      priority: "baixa",
      status: "fechado",
      expectedMessage: "Status inválido",
    },
  ];

  for (const payload of invalidPayloads) {
    const { expectedMessage, ...ticket } = payload;
    const response = await post("/api/tickets", ticket);
    assert.equal(response.status, 400);
    assert.deepEqual(response.body, { message: expectedMessage });
  }
});

test("POST /api/tickets rejeita texto acima do limite", async () => {
  const titleResponse = await post("/api/tickets", {
    title: "A".repeat(121),
    description: "Descrição",
    category: "Software",
    priority: "baixa",
  });

  assert.equal(titleResponse.status, 400);
  assert.deepEqual(titleResponse.body, {
    message: "Título excede o limite de 120 caracteres",
  });

  const descriptionResponse = await post("/api/tickets", {
    title: "Descrição longa",
    description: "A".repeat(2001),
    category: "Software",
    priority: "baixa",
  });

  assert.equal(descriptionResponse.status, 400);
  assert.deepEqual(descriptionResponse.body, {
    message: "Descrição excede o limite de 2000 caracteres",
  });
});

test("POST /api/tickets rejeita JSON inválido", async () => {
  const response = await post("/api/tickets", "{");

  assert.equal(response.status, 400);
  assert.deepEqual(response.body, { message: "JSON inválido" });
});

test("rota desconhecida retorna 404 JSON", async () => {
  const response = await get("/rota-desconhecida");

  assert.equal(response.status, 404);
  assert.deepEqual(response.body, { message: "Rota não encontrada" });
});

test("POST /api/tickets aceita título com 120 caracteres", async () => {
  const title = "A".repeat(120);
  const response = await post("/api/tickets", {
    title,
    description: "Descrição válida",
    category: "Software",
    priority: "baixa",
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.title, title);
});

test("POST /api/tickets aceita descrição com 2000 caracteres", async () => {
  const description = "A".repeat(2000);
  const response = await post("/api/tickets", {
    title: "Descrição longa",
    description,
    category: "Software",
    priority: "baixa",
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.description, description);
});

test("POST /api/tickets rejeita descrição só com espaços", async () => {
  const response = await post("/api/tickets", {
    title: "Chamado com descrição inválida",
    description: "   ",
    category: "Software",
    priority: "baixa",
  });

  assert.equal(response.status, 400);
  assert.deepEqual(response.body, {
    message: "Campos obrigatórios: title, description, category, priority",
  });
});

test("POST /api/tickets rejeita JSON acima de 100kb", async () => {
  const payload = JSON.stringify({
    title: "Payload grande",
    description: "A".repeat(110 * 1024),
    category: "Software",
    priority: "baixa",
  });
  const response = await post("/api/tickets", payload);

  assert.equal(response.status, 413);
  assert.deepEqual(response.body, {
    message: "JSON excede o tamanho permitido",
  });
});
