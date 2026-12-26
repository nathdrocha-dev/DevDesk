const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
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
  assert.equal(response.body.length, 3);
});

test("GET /api/tickets/1 retorna o chamado existente", async () => {
  const response = await get("/api/tickets/1");

  assert.equal(response.status, 200);
  assert.equal(response.body.id, 1);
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

test("rota desconhecida retorna 404 JSON", async () => {
  const response = await get("/rota-desconhecida");

  assert.equal(response.status, 404);
  assert.deepEqual(response.body, { message: "Rota não encontrada" });
});
