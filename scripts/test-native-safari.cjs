"use strict";

const { spawn } = require("node:child_process");
const { setTimeout: delay } = require("node:timers/promises");

const BASE_URL = "http://127.0.0.1:3000";
const WEBDRIVER_URL = "http://127.0.0.1:4444";

async function waitUntil(check, label, timeoutMs = 90000) {
  const started = Date.now();
  let lastError;
  while (Date.now() - started < timeoutMs) {
    try {
      const result = await check();
      if (result) return result;
    } catch (error) {
      lastError = error;
    }
    await delay(500);
  }
  throw new Error("Timed out waiting for " + label + (lastError ? ": " + lastError.message : ""));
}

async function main() {
  const app = spawn("npm", ["run", "dev"], { stdio: "inherit", env: { ...process.env, PORT: "3000" } });
  const safariDriver = spawn("safaridriver", ["-p", "4444"], { stdio: "inherit" });
  let sessionId;

  async function webdriver(method, path, body) {
    const response = await fetch(WEBDRIVER_URL + path, {
      method,
      headers: { "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || payload.value?.error) {
      throw new Error("WebDriver " + method + " " + path + " failed: " + JSON.stringify(payload));
    }
    return payload.value;
  }

  async function execute(script) {
    return webdriver("POST", "/session/" + sessionId + "/execute/sync", { script, args: [] });
  }

  try {
    await waitUntil(async () => {
      const response = await fetch(BASE_URL);
      return response.ok;
    }, "Next.js development server");

    await waitUntil(async () => {
      const response = await fetch(WEBDRIVER_URL + "/status");
      return response.ok;
    }, "SafariDriver service");

    const session = await webdriver("POST", "/session", { capabilities: { alwaysMatch: { browserName: "safari" } } });
    sessionId = session.sessionId;
    if (!sessionId) throw new Error("SafariDriver did not return a WebDriver session id");
    console.log("Native Safari session started:", session.capabilities?.browserVersion || "version unavailable");

    await webdriver("POST", "/session/" + sessionId + "/url", { url: BASE_URL });
    await waitUntil(async () => {
      const state = await execute("return document.readyState === \"complete\" && !!document.querySelector(\"main\")");
      return state === true;
    }, "portfolio page load in Safari");

    const pageInfo = await execute("return { title: document.title, userAgent: navigator.userAgent, width: window.innerWidth, height: window.innerHeight };");
    console.log("Native Safari page:", JSON.stringify(pageInfo));

    const webglInfo = await waitUntil(async () => {
      return execute("return (() => { const canvas = document.querySelector(\".three-hero-scene canvas\"); if (!canvas) return null; const gl = canvas.getContext(\"webgl2\") || canvas.getContext(\"webgl\"); if (!gl) return { canvas: true, supported: false }; const debug = gl.getExtension(\"WEBGL_debug_renderer_info\"); const renderer = debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); const extension = gl.getExtension(\"WEBGL_lose_context\"); if (!extension) return { canvas: true, supported: false, renderer }; window.__portfolioGL = gl; window.__portfolioLose = () => extension.loseContext(); window.__portfolioRestore = () => extension.restoreContext(); return { canvas: true, supported: true, version: gl.getParameter(gl.VERSION), renderer, lost: gl.isContextLost() }; })();");
    }, "WebGL canvas and context in native Safari", 45000);

    if (!webglInfo?.supported) throw new Error("Native Safari did not expose a usable WebGL context: " + JSON.stringify(webglInfo));
    if (/swiftshader|llvmpipe|software raster/i.test(webglInfo.renderer || "")) {
      throw new Error("Safari is using a software renderer, not a hardware GPU: " + webglInfo.renderer);
    }
    console.log("Native Safari WebGL renderer:", webglInfo.renderer);

    await execute("window.__portfolioLose(); return true;");
    await waitUntil(async () => execute("return !!document.querySelector(\".three-hero-context-fallback\")"), "WebGL lost-context fallback", 15000);
    const lostState = await execute("return window.__portfolioGL.isContextLost();");
    if (lostState !== true) throw new Error("WebGL context did not enter the lost state");
    console.log("Safari displayed the fallback after WebGL context loss.");

    await execute("window.__portfolioRestore(); return true;");
    await waitUntil(async () => execute("return !document.querySelector(\".three-hero-context-fallback\") && !window.__portfolioGL.isContextLost();"), "WebGL context restoration", 30000);
    console.log("Safari restored the WebGL context and removed the fallback.");
    console.log("NATIVE_SAFARI_WEBGL_RESULT=PASS " + JSON.stringify({ browser: "Safari", renderer: webglInfo.renderer, version: webglInfo.version }));
  } finally {
    if (sessionId) {
      try { await webdriver("DELETE", "/session/" + sessionId); } catch (error) { console.warn("Could not close Safari session:", error.message); }
    }
    app.kill("SIGTERM");
    safariDriver.kill("SIGTERM");
  }
}

main().catch((error) => {
  console.error("NATIVE_SAFARI_WEBGL_RESULT=FAIL", error);
  process.exitCode = 1;
});
