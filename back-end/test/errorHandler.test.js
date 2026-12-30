const { test } = require("node:test");
const assert = require("node:assert/strict");
const AppError = require("../src/errors/AppError");
const errorHandler = require("../src/middlewares/errorHandler");

function createResponse(headersSent = false) {
  return {
    headersSent,
    statusCode: null,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("AppError válido responde status e message", () => {
  for (const statusCode of [400, 404]) {
    const error = new AppError("Erro esperado", statusCode);
    const res = createResponse();

    errorHandler(error, {}, res, () => {});

    assert.equal(res.statusCode, statusCode);
    assert.deepEqual(res.body, { message: "Erro esperado" });
  }
});

test("AppError com status inválido responde 500", () => {
  const originalConsoleError = console.error;
  console.error = () => {};

  try {
    for (const statusCode of [200, 399, 600, 1.5, "404", undefined]) {
      const error = new AppError("Erro interno", statusCode);
      const res = createResponse();

      errorHandler(error, {}, res, () => {});

      assert.equal(res.statusCode, 500);
      assert.deepEqual(res.body, {
        message: "Erro interno do servidor",
      });
    }
  } finally {
    console.error = originalConsoleError;
  }
});

test("headersSent delega ao next", () => {
  const error = new AppError("Erro esperado", 400);
  const res = createResponse(true);
  let nextError;

  errorHandler(error, {}, res, (receivedError) => {
    nextError = receivedError;
  });

  assert.equal(nextError, error);
  assert.equal(res.statusCode, null);
  assert.equal(res.body, undefined);
});

test("JSON inválido responde 400", () => {
  const error = { type: "entity.parse.failed" };
  const res = createResponse();

  errorHandler(error, {}, res, () => {});

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, { message: "JSON inválido" });
});

test("JSON grande responde 413", () => {
  const error = { type: "entity.too.large" };
  const res = createResponse();

  errorHandler(error, {}, res, () => {});

  assert.equal(res.statusCode, 413);
  assert.deepEqual(res.body, {
    message: "JSON excede o tamanho permitido",
  });
});
