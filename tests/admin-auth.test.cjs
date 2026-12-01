const { test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const { transformSync } = require("next/dist/build/swc");
const axios = require("axios");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const BASE_URL = "https://backend.example.test";
const TOKEN_KEY = "levendula-admin-token";
const originalAdapter = axios.defaults.adapter;
let auth;
let requests;
let responseStatus;
let offline;
let storage;

// Use the compiler already shipped with Next, without changing application modules.
function loadSource(relativePath, mocks = {}) {
  const filename = path.resolve(__dirname, "..", relativePath);
  const { code } = transformSync(fs.readFileSync(filename, "utf8"), {
    filename,
    jsc: {
      parser: { syntax: "ecmascript", jsx: true },
      target: "es2020",
      transform: { react: { runtime: "automatic" } },
    },
    module: { type: "commonjs" },
  });
  const localRequire = createRequire(filename);
  const module = { exports: {} };
  new Function("require", "module", "exports", code)(
    (id) => (Object.hasOwn(mocks, id) ? mocks[id] : localRequire(id)),
    module,
    module.exports,
  );
  return module.exports;
}

beforeEach(() => {
  storage = new Map();
  global.window = Object.assign(new EventTarget(), {
    sessionStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    },
  });
  requests = [];
  responseStatus = 200;
  offline = false;
  axios.defaults.adapter = async (config) => {
    requests.push(config);
    if (offline) throw new Error("offline");
    const response = {
      status: responseStatus,
      data: { token: "test-session-token" },
      config,
      headers: {},
    };
    if (responseStatus >= 400) {
      throw new axios.AxiosError(
        "request failed",
        null,
        config,
        null,
        response,
      );
    }
    return response;
  };
  auth = loadSource("lib/admin-api.js", { "../utils/const": { BASE_URL } });
});

afterEach(() => {
  axios.defaults.adapter = originalAdapter;
  delete global.window;
});

test("login stores only the token and admin requests attach it, unlike public requests", async () => {
  await auth.loginAdmin("admin", "secret-password");
  assert.equal(requests[0].url, `${BASE_URL}/v1/admin/session`);
  assert.deepEqual(JSON.parse(requests[0].data), {
    username: "admin",
    password: "secret-password",
  });
  assert.equal(requests[0].headers.Authorization, undefined);
  assert.deepEqual([...storage.values()], ["test-session-token"]);

  await auth.default.get("/v1/orders");
  assert.equal(requests[1].headers.Authorization, "Bearer test-session-token");

  await axios.get(`${BASE_URL}/v1/products`);
  assert.equal(requests[2].headers.Authorization, undefined);
});

test("a token survives a page reload in the same tab", async () => {
  storage.set(TOKEN_KEY, "existing-token");
  const reloaded = loadSource("lib/admin-api.js", {
    "../utils/const": { BASE_URL },
  });
  await reloaded.default.get("/v1/admin/session");
  assert.equal(requests[0].headers.Authorization, "Bearer existing-token");
});

test("failed login does not create a browser session", async () => {
  responseStatus = 401;
  await assert.rejects(auth.loginAdmin("admin", "wrong"));
  assert.equal(auth.getAdminToken(), null);
});

test("401 clears the session and notifies the admin gate, but 500 does not", async () => {
  storage.set(TOKEN_KEY, "existing-token");
  let ended = 0;
  window.addEventListener(auth.ADMIN_SESSION_ENDED, () => ended++);
  responseStatus = 500;
  await assert.rejects(auth.default.get("/v1/orders"));
  assert.equal(auth.getAdminToken(), "existing-token");
  assert.equal(ended, 0);

  responseStatus = 401;
  await assert.rejects(auth.default.get("/v1/orders"));
  assert.equal(auth.getAdminToken(), null);
  assert.equal(ended, 1);
});

test("logout revokes the token and clears local access even when offline", async () => {
  storage.set(TOKEN_KEY, "existing-token");
  await auth.logoutAdmin();
  assert.equal(requests[0].method, "delete");
  assert.equal(requests[0].url, "/v1/admin/session");
  assert.equal(requests[0].headers.Authorization, "Bearer existing-token");
  assert.equal(auth.getAdminToken(), null);

  storage.set(TOKEN_KEY, "another-token");
  offline = true;
  await assert.rejects(auth.logoutAdmin());
  assert.equal(auth.getAdminToken(), null);
});

test("server-side rendering never includes protected admin contents", () => {
  delete global.window;
  assert.equal(auth.getAdminToken(), null);
  const theme = loadSource("utils/const.js");
  const { default: AdminAuth } = loadSource("components/admin/AdminAuth.js", {
    "../../lib/admin-api": auth,
    "../../utils/const": theme,
  });
  const html = renderToStaticMarkup(
    React.createElement(
      AdminAuth,
      null,
      React.createElement("div", null, "PRIVATE ADMIN CONTENT"),
    ),
  );
  assert.ok(!html.includes("PRIVATE ADMIN CONTENT"));
  assert.ok(html.includes('role="progressbar"'));
});
