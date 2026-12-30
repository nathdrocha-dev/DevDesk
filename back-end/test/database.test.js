const { test } = require("node:test");
const assert = require("node:assert/strict");

const databasePath = require.resolve("../src/database");
const envKeys = [
  "DB_HOST",
  "DB_PORT",
  "DB_USER",
  "DB_PASSWORD",
  "DB_NAME",
];

function loadDatabase(overrides) {
  const originalEnv = {};

  for (const key of envKeys) {
    originalEnv[key] = process.env[key];
    delete process.env[key];
  }

  Object.assign(process.env, overrides);
  delete require.cache[databasePath];

  try {
    return require(databasePath);
  } finally {
    for (const key of envKeys) {
      delete process.env[key];
      if (originalEnv[key] !== undefined) {
        process.env[key] = originalEnv[key];
      }
    }
    delete require.cache[databasePath];
  }
}

test("DB_HOST ausente lança erro", () => {
  assert.throws(
    () =>
      loadDatabase({
        DB_USER: "root",
        DB_PASSWORD: "",
        DB_NAME: "devdesk",
      }),
    /DB_HOST/,
  );
});

test("DB_USER ausente lança erro", () => {
  assert.throws(
    () =>
      loadDatabase({
        DB_HOST: "localhost",
        DB_PASSWORD: "",
        DB_NAME: "devdesk",
      }),
    /DB_USER/,
  );
});

test("DB_NAME ausente lança erro", () => {
  assert.throws(
    () =>
      loadDatabase({
        DB_HOST: "localhost",
        DB_USER: "root",
        DB_PASSWORD: "",
      }),
    /DB_NAME/,
  );
});

test("host, user e name só com espaço lançam erro", () => {
  assert.throws(
    () =>
      loadDatabase({
        DB_HOST: "   ",
        DB_USER: "root",
        DB_PASSWORD: "",
        DB_NAME: "devdesk",
      }),
    /DB_HOST/,
  );
  assert.throws(
    () =>
      loadDatabase({
        DB_HOST: "localhost",
        DB_USER: "   ",
        DB_PASSWORD: "",
        DB_NAME: "devdesk",
      }),
    /DB_USER/,
  );
  assert.throws(
    () =>
      loadDatabase({
        DB_HOST: "localhost",
        DB_USER: "root",
        DB_PASSWORD: "",
        DB_NAME: "   ",
      }),
    /DB_NAME/,
  );
});

test("DB_PORT ausente usa 3306 sem lançar", async () => {
  const pool = loadDatabase({
    DB_HOST: "localhost",
    DB_USER: "root",
    DB_PASSWORD: "",
    DB_NAME: "devdesk",
  });

  try {
    assert.equal(typeof pool.getConnection, "function");
    assert.equal(pool.pool.config.connectionConfig.port, 3306);
    assert.equal(pool.pool.config.queueLimit, 20);
  } finally {
    await pool.end();
  }
});

test("DB_PORT inválido lança erro", () => {
  for (const port of ["0", "65536", "3306abc", ""]) {
    assert.throws(
      () =>
        loadDatabase({
          DB_HOST: "localhost",
          DB_PORT: port,
          DB_USER: "root",
          DB_PASSWORD: "",
          DB_NAME: "devdesk",
        }),
      /DB_PORT/,
    );
  }
});

test("pool carrega com DB_PORT=3306", async () => {
  const pool = loadDatabase({
    DB_HOST: "localhost",
    DB_PORT: "3306",
    DB_USER: "root",
    DB_PASSWORD: "",
    DB_NAME: "devdesk",
  });

  try {
    assert.equal(typeof pool.getConnection, "function");
    assert.equal(pool.pool.config.connectionConfig.port, 3306);
    assert.equal(pool.pool.config.queueLimit, 20);
  } finally {
    await pool.end();
  }
});
