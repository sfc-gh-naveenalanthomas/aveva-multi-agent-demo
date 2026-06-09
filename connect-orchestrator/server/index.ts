import express from "express";
import cors from "cors";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

import { connect, getConnection } from "./snowflake.js";
import { streamAgentChat, callCortexAgent, AGENTS } from "./agents.js";
import { ensureToken, getAccountUrl } from "./snowflake.js";
import { startOrchestrator, stopOrchestrator, getOrchestratorState, updateConfig, approveAction, dismissAction, triggerCycle } from "./orchestrator.js";
import { setupWebSocket, addSSEClient, removeSSEClient } from "./websocket.js";
import { resetScenarios } from "./scenarios.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const server = createServer(app);
const PORT = parseInt(process.env.PORT || "3001");

// ─── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── API: Health ─────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", engine: "Connect Orchestrator", uptime: process.uptime() });
});

// ─── DEBUG: Token inspection ────────────────────────────────────────────────
app.get("/api/debug/token", (_req, res) => {
  const conn = getConnection() as any;
  const allKeys = Object.keys(conn).sort();
  // Call getTokens()
  let tokensResult: any = null;
  try { tokensResult = conn.getTokens(); } catch (e: any) { tokensResult = `error: ${e.message}`; }
  // Check prototype methods
  const protoKeys = Object.getOwnPropertyNames(Object.getPrototypeOf(conn)).sort();
  // Dig into internal services
  let internalKeys: any = {};
  for (const k of allKeys) {
    const v = conn[k];
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const subKeys = Object.keys(v).filter(sk => sk.includes('oken') || sk.includes('aster') || sk.includes('ession') || sk.includes('onnection'));
      if (subKeys.length > 0) internalKeys[k] = subKeys;
    }
  }
  res.json({ allKeys, protoKeys, tokensResult, internalKeys });
});

// ─── DEBUG: Test REST login directly ────────────────────────────────────────
app.get("/api/debug/test-login", async (_req, res) => {
  const account = process.env.SNOWFLAKE_ACCOUNT || "SFSENORTHAMERICA-POLARIS1";
  const loginUrl = `https://${account.toLowerCase()}.snowflakecomputing.com/session/v1/login-request`;
  const user = process.env.SNOWFLAKE_USER || "nthomas";
  const pass = process.env.SNOWFLAKE_PASSWORD || "";
  
  try {
    const response = await fetch(loginUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        data: {
          ACCOUNT_NAME: account,
          LOGIN_NAME: user,
          PASSWORD: pass,
          CLIENT_APP_ID: "ConnectOrchestrator",
          CLIENT_APP_VERSION: "1.0.0",
        },
      }),
    });
    const status = response.status;
    const text = await response.text();
    const hasToken = text.includes('"token"');
    res.json({ 
      loginUrl, user, passLength: pass.length, 
      httpStatus: status, hasToken, 
      responsePreview: text.slice(0, 300) 
    });
  } catch (e: any) {
    res.json({ loginUrl, user, passLength: pass.length, error: e.message });
  }
});

// ─── API: Orchestrator State ─────────────────────────────────────────────────
app.get("/api/orchestrator/state", (_req, res) => {
  res.json(getOrchestratorState());
});

app.post("/api/orchestrator/config", (req, res) => {
  const config = updateConfig(req.body);
  res.json(config);
});

app.post("/api/orchestrator/start", (_req, res) => {
  startOrchestrator();
  res.json({ status: "started" });
});

app.post("/api/orchestrator/stop", (_req, res) => {
  stopOrchestrator();
  res.json({ status: "stopped" });
});

app.post("/api/orchestrator/trigger", (_req, res) => {
  triggerCycle();
  res.json({ status: "cycle_triggered" });
});

app.post("/api/orchestrator/reset", (_req, res) => {
  resetScenarios();
  res.json({ status: "scenarios_reset" });
});

// ─── API: Actions (approve/dismiss) ─────────────────────────────────────────
app.post("/api/actions/approve", (req, res) => {
  const { actionId } = req.body;
  const success = approveAction(actionId);
  res.json({ success });
});

app.post("/api/actions/dismiss", (req, res) => {
  const { actionId } = req.body;
  const success = dismissAction(actionId);
  res.json({ success });
});

// ─── API: SSE stream for dashboard events (fallback when WebSocket unavailable) ───
app.get("/api/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.write("data: {\"type\":\"connected\",\"payload\":{\"message\":\"SSE connected\"}}\n\n");
  addSSEClient(res);
  req.on("close", () => removeSSEClient(res));
});

// ─── API: Agents info ────────────────────────────────────────────────────────
app.get("/api/agents", (_req, res) => {
  res.json(Object.values(AGENTS));
});

// ─── API: Agent Chat (user-initiated, SSE streaming) ─────────────────────────
app.post("/api/agent/stream", async (req, res) => {
  const { message } = req.body;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Log token state for debugging
  const token = await ensureToken();
  console.log(`[Chat] Token length: ${token.length}, first 10: ${token.slice(0, 10)}`);

  res.write(`event: response.status\ndata: ${JSON.stringify({ message: "Processing with Cortex Agent...", status: "planning" })}\n\n`);

  try {
    const result = await callCortexAgent("field", message);
    console.log(`[Chat] Agent result: success=${result.success}, error=${result.error}, text_len=${result.text.length}`);
    if (result.success && result.text) {
      res.write(`event: response.text.delta\ndata: ${JSON.stringify({ text: result.text })}\n\n`);
    } else {
      res.write(`event: error\ndata: ${JSON.stringify({ error: result.error || "No response from agent" })}\n\n`);
    }
  } catch (err: any) {
    console.error(`[Chat] Exception: ${err.message}`);
    res.write(`event: error\ndata: ${JSON.stringify({ error: err.message })}\n\n`);
  }

  res.write(`event: done\ndata: {}\n\n`);
  res.end();
});

// ─── Static files (production) ───────────────────────────────────────────────
const distPath = path.resolve(__dirname, "../dist");
app.use(express.static(distPath));
app.use(express.static(path.resolve(__dirname, "../public")));
app.get("/{*splat}", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// ─── Start ───────────────────────────────────────────────────────────────────
async function start() {
  console.log("\n  ╔══════════════════════════════════════════════╗");
  console.log("  ║     Connect · Multi-Agent Orchestrator       ║");
  console.log("  ║     Powered by Snowflake Cortex              ║");
  console.log("  ╚══════════════════════════════════════════════╝\n");

  // Setup WebSocket
  setupWebSocket(server);

  // Connect to Snowflake
  try {
    await connect();
  } catch (err) {
    console.warn("[Connect] Snowflake connection failed — scenarios will use fabricated data");
  }

  // Start the orchestrator
  startOrchestrator();

  // Start server
  server.listen(PORT, () => {
    console.log(`[Connect] Server running on http://localhost:${PORT}`);
    console.log(`[Connect] WebSocket on ws://localhost:${PORT}/ws`);
    console.log(`[Connect] Orchestrator active — scanning every 30s\n`);
  });
}

start();
