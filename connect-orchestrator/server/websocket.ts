import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";
import type { Response } from "express";

// ─── State ──────────────────────────────────────────────────────────────────
let wss: WebSocketServer | null = null;
const sseClients: Set<Response> = new Set();

// ─── SSE Client Management ──────────────────────────────────────────────────
export function addSSEClient(res: Response): void {
  sseClients.add(res);
}

export function removeSSEClient(res: Response): void {
  sseClients.delete(res);
}

// ─── Setup ──────────────────────────────────────────────────────────────────
export function setupWebSocket(server: Server): WebSocketServer {
  wss = new WebSocketServer({ server, path: "/ws" });

  wss.on("connection", (ws) => {
    console.log("[WS] Client connected");
    ws.send(JSON.stringify({
      type: "connected",
      payload: { message: "Connect Orchestrator live" },
    }));

    ws.on("close", () => {
      console.log("[WS] Client disconnected");
    });
  });

  console.log("[WS] WebSocket server ready on /ws");
  return wss;
}

// ─── Generic broadcast (WebSocket + SSE) ─────────────────────────────────────
export function broadcast(type: string, payload: any): void {
  const data = JSON.stringify({ type, payload, timestamp: new Date().toISOString() });

  // Send to WebSocket clients
  if (wss) {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  // Send to SSE clients
  sseClients.forEach((client) => {
    try {
      client.write(`data: ${data}\n\n`);
    } catch {
      sseClients.delete(client);
    }
  });
}

// ─── Convenience helpers (backwards compat) ─────────────────────────────────
export function broadcastAlert(alert: { id: string; type: string; message: string; timestamp: string }): void {
  broadcast("alert", alert);
}

export function broadcastAnomaly(anomaly: any): void {
  broadcast("anomaly", anomaly);
}

export function broadcastAction(action: any): void {
  broadcast("action", action);
}
