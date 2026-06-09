import { getSessionToken, ensureToken, refreshSessionToken, getAccountUrl, query } from "./snowflake.js";
import { broadcast } from "./websocket.js";

// ─── Agent Registry ─────────────────────────────────────────────────────────
export interface AgentConfig {
  id: string;
  name: string;
  icon: string;
  database: string;
  schema: string;
  agentName: string;
  description: string;
}

export const AGENTS: Record<string, AgentConfig> = {
  fleet: {
    id: "fleet",
    name: "Fleet Agent",
    icon: "🚛",
    database: "AVEVA_WORLD_DEMO",
    schema: "PUBLIC",
    agentName: "FLEET_DATA_AGENT",
    description: "Mining haul truck fleet analytics (10 trucks)",
  },
  field: {
    id: "field",
    name: "Field Operator",
    icon: "💧",
    database: "AVEVA_WORLD_DEMO",
    schema: "PUBLIC",
    agentName: "FIELD_OPERATOR_AGENT",
    description: "Pump health + truck data + knowledge base",
  },
  knowledge: {
    id: "knowledge",
    name: "Knowledge Base",
    icon: "📚",
    database: "AVEVA_WORLD_DEMO",
    schema: "PUBLIC",
    agentName: "",
    description: "OEM docs, SOPs, incident reports (28 documents)",
  },
  predictive: {
    id: "predictive",
    name: "Predictive",
    icon: "🔮",
    database: "AVEVA_WORLD_DEMO",
    schema: "PUBLIC",
    agentName: "PREDICTIVE_AGENT",
    description: "Bearing degradation prediction & failure forecasting",
  },
  energy: {
    id: "energy",
    name: "Energy",
    icon: "⚡",
    database: "AVEVA_WORLD_DEMO",
    schema: "PUBLIC",
    agentName: "ENERGY_OPTIMIZER_AGENT",
    description: "ERCOT price optimization & load shifting",
  },
  cost: {
    id: "cost",
    name: "Cost & SLA",
    icon: "💰",
    database: "AVEVA_WORLD_DEMO",
    schema: "PUBLIC",
    agentName: "COST_SLA_AGENT",
    description: "Delivery SLA compliance & penalty tracking",
  },
};

// ─── Types ──────────────────────────────────────────────────────────────────
export interface AgentResponse {
  agentId: string;
  text: string;
  sql?: string;
  duration: number;
  success: boolean;
  error?: string;
}

// ─── Call Snowflake Cortex Agent ────────────────────────────────────────────
export async function callCortexAgent(
  agentId: string,
  question: string
): Promise<AgentResponse> {
  const agent = AGENTS[agentId];
  if (!agent || !agent.agentName) {
    return { agentId, text: "", duration: 0, success: false, error: "Agent not configured for REST calls" };
  }

  const start = Date.now();
  const url = `${getAccountUrl()}/api/v2/databases/${agent.database}/schemas/${agent.schema}/agents/${agent.agentName}:run`;
  const token = await ensureToken();

  // Emit calling event
  broadcast("agent:calling", { agentId, agentName: agent.name, icon: agent.icon, question });

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Snowflake Token="${token}"`,
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: [{ type: "text", text: question }] }],
        stream: false,
      }),
    });

    const duration = Date.now() - start;

    if (!response.ok) {
      const errText = await response.text();
      broadcast("agent:error", { agentId, error: errText, duration });
      return { agentId, text: "", duration, success: false, error: `HTTP ${response.status}: ${errText.slice(0, 200)}` };
    }

    const data = await response.json();
    let text = "";
    let sql = "";

    // Extract text and SQL from response — handle multiple schema versions
    const content = data.message?.content || data.choices?.[0]?.messages?.[0]?.content || data.content || [];
    for (const block of content) {
      if (block.type === "text") text += block.text;
      if (block.type === "tool_results") {
        for (const tr of block.tool_results || []) {
          for (const inner of tr.content || []) {
            if (inner.type === "text") text += inner.text;
            if (inner.type === "sql") sql = inner.statement || inner.sql || "";
          }
          // Also check tool_results top-level for SQL
          if (tr.sql) sql = tr.sql;
          if (tr.statement) sql = tr.statement;
        }
      }
      if (block.type === "tool_result") {
        for (const inner of block.content || []) {
          if (inner.type === "json" && inner.json?.text) text += inner.json.text;
          if (inner.type === "json" && inner.json?.sql) sql = inner.json.sql;
          if (inner.type === "json" && inner.json?.statement) sql = inner.json.statement;
          if (inner.type === "text") text += inner.text;
          if (inner.type === "sql") sql = inner.statement || inner.sql || "";
        }
      }
      // Handle tool_use blocks that contain SQL in their input
      if (block.type === "tool_use" && block.input?.query) {
        sql = block.input.query;
      }
    }

    // Also try extracting SQL from the raw response if embedded in text
    if (!sql && text) {
      const sqlMatch = text.match(/```sql\n([\s\S]*?)```/);
      if (sqlMatch) sql = sqlMatch[1].trim();
    }

    // Fallback: try top-level text field
    if (!text && data.message?.text) text = data.message.text;
    if (!text && typeof data.text === "string") text = data.text;

    // Log for debugging
    if (!text) {
      console.log(`[Agent:${agentId}] No text extracted. Response keys: ${JSON.stringify(Object.keys(data))}, content types: ${JSON.stringify(content.map((b: any) => b.type))}`);
    }
    if (sql) {
      console.log(`[Agent:${agentId}] SQL extracted: ${sql.slice(0, 100)}...`);
    } else {
      console.log(`[Agent:${agentId}] No SQL found. Content blocks: ${JSON.stringify(content.map((b: any) => ({ type: b.type, keys: Object.keys(b) })))}`);
    }

    broadcast("agent:response", { agentId, text: text.slice(0, 2000), sql, duration });
    return { agentId, text, sql, duration, success: true };
  } catch (err: any) {
    const duration = Date.now() - start;
    broadcast("agent:error", { agentId, error: err.message, duration });
    return { agentId, text: "", duration, success: false, error: err.message };
  }
}

// ─── Cortex Search (Knowledge Base) ─────────────────────────────────────────
export async function callKnowledgeSearch(searchQuery: string): Promise<AgentResponse> {
  const agentId = "knowledge";
  const start = Date.now();

  broadcast("agent:calling", {
    agentId,
    agentName: AGENTS.knowledge.name,
    icon: AGENTS.knowledge.icon,
    question: searchQuery,
  });

  try {
    const escaped = searchQuery.replace(/'/g, "''").replace(/"/g, '\\"');
    const searchJson = `{"query": "${escaped}", "columns": ["TITLE","DOC_TYPE","SOURCE","CONTENT"], "limit": 3}`;
    const sql = `SELECT SNOWFLAKE.CORTEX.SEARCH_PREVIEW('AVEVA_WORLD_DEMO.PUBLIC.INDUSTRIAL_DOCS_SEARCH', '${searchJson}')`;

    const rows = await query(sql);
    const duration = Date.now() - start;

    if (rows.length === 0) {
      broadcast("agent:response", { agentId, text: "No documents found", duration });
      return { agentId, text: "No documents found", sql, duration, success: true };
    }

    const raw = Object.values(rows[0])[0] as string;
    const parsed = JSON.parse(raw);
    const docs = parsed.results || [];
    const text = docs
      .map((d: any, i: number) => `[${i + 1}] ${d.TITLE} (${d.DOC_TYPE}): ${(d.CONTENT || "").slice(0, 200)}`)
      .join("\n\n");

    broadcast("agent:response", { agentId, text: text.slice(0, 300), sql: "CORTEX.SEARCH_PREVIEW(...)", duration });
    return { agentId, text, sql, duration, success: true };
  } catch (err: any) {
    const duration = Date.now() - start;
    broadcast("agent:error", { agentId, error: err.message, duration });
    return { agentId, text: "", duration, success: false, error: err.message };
  }
}

// ─── Cortex Complete (for Predictive/Energy/Cost analysis) ──────────────────
export async function callCortexComplete(
  agentId: string,
  systemPrompt: string,
  userPrompt: string
): Promise<AgentResponse> {
  const agent = AGENTS[agentId] || { name: agentId, icon: "🤖" };
  const start = Date.now();

  broadcast("agent:calling", {
    agentId,
    agentName: agent.name,
    icon: agent.icon,
    question: userPrompt.slice(0, 100),
  });

  try {
    const escaped = (systemPrompt + "\n\n" + userPrompt).replace(/'/g, "''");
    const sql = `SELECT SNOWFLAKE.CORTEX.COMPLETE('mistral-large2', '${escaped}') AS response`;
    const rows = await query(sql);
    const duration = Date.now() - start;

    const text = rows[0]?.RESPONSE || rows[0]?.response || "";

    broadcast("agent:response", { agentId, text: text.slice(0, 300), sql: "CORTEX.COMPLETE(mistral-large2, ...)", duration });
    return { agentId, text, duration, success: true };
  } catch (err: any) {
    const duration = Date.now() - start;
    broadcast("agent:error", { agentId, error: err.message, duration });
    return { agentId, text: "", duration, success: false, error: err.message };
  }
}

// ─── Direct SQL query for data agents ───────────────────────────────────────
export async function callDataQuery(agentId: string, sql: string, description: string): Promise<AgentResponse> {
  const agent = AGENTS[agentId] || { name: agentId, icon: "🤖" };
  const start = Date.now();

  broadcast("agent:calling", {
    agentId,
    agentName: agent.name,
    icon: agent.icon,
    question: description,
  });

  try {
    const rows = await query(sql);
    const duration = Date.now() - start;
    const text = JSON.stringify(rows.slice(0, 10), null, 2);

    broadcast("agent:response", { agentId, text: `${rows.length} rows returned`, sql, duration });
    return { agentId, text, sql, duration, success: true };
  } catch (err: any) {
    const duration = Date.now() - start;
    broadcast("agent:error", { agentId, error: err.message, duration });
    return { agentId, text: "", duration, success: false, error: err.message };
  }
}

// ─── Stream agent chat for user interactions ────────────────────────────────
export async function streamAgentChat(
  userMessage: string,
  onEvent: (event: string, data: string) => void,
  onDone: () => void,
  onError: (err: Error) => void
): Promise<void> {
  // Route to the Field Operator agent (it has the most tools)
  const agent = AGENTS.field;
  const url = `${getAccountUrl()}/api/v2/databases/${agent.database}/schemas/${agent.schema}/agents/${agent.agentName}:run`;
  const token = await ensureToken();

  try {
    // Try streaming first
    let response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Snowflake Token="${token}"`,
        Accept: "text/event-stream",
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: [{ type: "text", text: userMessage }] }],
        stream: true,
      }),
    });

    // If streaming gets 401, fall back to non-streaming
    if (response.status === 401) {
      console.log("[Chat] Streaming 401, falling back to non-streaming mode");
      onEvent("response.status", JSON.stringify({ message: "Processing query...", status: "planning" }));

      response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Snowflake Token="${token}"`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: [{ type: "text", text: userMessage }] }],
          stream: false,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Agent API error ${response.status}: ${errText.slice(0, 200)}`);
      }

      const data = await response.json();
      // Extract text from non-streaming response
      let text = "";
      const content = data.message?.content || data.choices?.[0]?.messages?.[0]?.content || [];
      for (const block of content) {
        if (block.type === "text") text += block.text;
        if (block.type === "tool_results") {
          for (const tr of block.tool_results || []) {
            for (const inner of tr.content || []) {
              if (inner.type === "text") text += inner.text;
            }
          }
        }
      }

      // Emit as SSE events for the frontend
      onEvent("response.text.delta", JSON.stringify({ text }));
      onDone();
      return;
    }

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Agent API error ${response.status}: ${text}`);
    }

    if (!response.body) throw new Error("No response body for streaming");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      let currentEvent = "message";
      for (const line of lines) {
        if (line.startsWith("event:")) {
          currentEvent = line.slice(6).trim();
        } else if (line.startsWith("data:")) {
          onEvent(currentEvent, line.slice(5).trim());
        } else if (line.trim() === "") {
          currentEvent = "message";
        }
      }
    }

    onDone();
  } catch (err) {
    onError(err instanceof Error ? err : new Error(String(err)));
  }
}
