import snowflake from "snowflake-sdk";

// ─── Constants ───────────────────────────────────────────────────────────────
const CLD_SCHEMA = "f6dd054e-d7b7-4b48-97f3-1b0eb2e91ab0";
const PUMP_TABLE = "water_leakage_pump_narrow_live";
const TRUCK_TABLE = "mining_haul_truck_narrow_live";

export const MONITORED_PUMPS = [
  "PMP-DMA04A-06", "PMP-DMA01C-13", "PMP-DMA02B-17",
  "PMP-DMA02D-21", "PMP-DMA03A-09", "PMP-DMA01A-01",
  "PMP-DMA01A-11", "PMP-DMA01B-14", "PMP-DMA01C-15",
  "PMP-DMA02A-16", "PMP-DMA02C-19", "PMP-DMA02D-22",
  "PMP-DMA03A-10", "PMP-DMA03B-03", "PMP-DMA03C-12",
  "PMP-DMA03D-05", "PMP-DMA04A-07", "PMP-DMA04B-08",
  "PMP-DMA04C-09", "PMP-DMA04D-10",
];

export const MONITORED_TRUCKS = [
  "Truck 101", "Truck 102", "Truck 103", "Truck 104", "Truck 105",
  "Truck 106", "Truck 107", "Truck 108", "Truck 109", "Truck 110",
];

export const PUMP_SENSORS = [
  "Thrust Bearing Temperature 3 Value °C",
  "Vibration X - Inboard Bearing Value",
  "Pump Efficiency Value %",
  "Motor Current Value A",
  "Motor Power Value kW",
  "Discharge Pressure Value bar",
];

export const TRUCK_SENSORS = [
  "Engine Coolant Temperature Value °C",
  "Engine Fuel Rate Value l/h",
  "Engine Load Value %",
  "Ground Speed Value km/h",
];

// ─── Types ───────────────────────────────────────────────────────────────────
export interface SensorReading {
  asset: string;
  sensor: string;
  value: number;
  timestamp: string;
  unit: string;
}

export interface TimeSeriesPoint {
  timestamp: string;
  value: number;
}

// ─── Connection ──────────────────────────────────────────────────────────────
let connection: snowflake.Connection | null = null;

export function getConnection(): snowflake.Connection {
  if (!connection) {
    connection = snowflake.createConnection({
      account: process.env.SNOWFLAKE_ACCOUNT || "SFSENORTHAMERICA-POLARIS1",
      username: process.env.SNOWFLAKE_USER || "nthomas",
      password: process.env.SNOWFLAKE_PASSWORD || "",
      warehouse: process.env.SNOWFLAKE_WAREHOUSE || "compute_wh",
      database: "AVEVA_CLD_DATA",
      schema: CLD_SCHEMA,
      role: process.env.SNOWFLAKE_ROLE || "accountadmin",
    });
  }
  return connection;
}

export async function connect(): Promise<void> {
  const conn = getConnection();
  return new Promise((resolve, reject) => {
    conn.connect(async (err) => {
      if (err) {
        console.error("Snowflake connection failed:", err.message);
        reject(err);
      } else {
        console.log("[Connect] Snowflake connected");
        // Also get a REST session token for agent API calls
        await refreshSessionToken();
        resolve();
      }
    });
  });
}

// ─── Query Helper ────────────────────────────────────────────────────────────
export async function query(sql: string): Promise<any[]> {
  const conn = getConnection();
  return new Promise((resolve, reject) => {
    conn.execute({
      sqlText: sql,
      complete: (err, _stmt, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      },
    });
  });
}

// ─── Sensor Queries ──────────────────────────────────────────────────────────
export async function getLatestSensors(): Promise<SensorReading[]> {
  const results: SensorReading[] = [];

  // Pumps
  const pumpList = MONITORED_PUMPS.map((a) => `'${a}'`).join(",");
  const pumpSensorList = PUMP_SENSORS.map((s) => `'${s}'`).join(",");
  const pumpSql = `
    SELECT "Name", "Field", "Value", "Timestamp"
    FROM AVEVA_CLD_DATA."${CLD_SCHEMA}"."${PUMP_TABLE}"
    WHERE "Name" IN (${pumpList})
      AND "Field" IN (${pumpSensorList})
      AND "Timestamp" >= DATEADD(hour, -1, CURRENT_TIMESTAMP())
    QUALIFY ROW_NUMBER() OVER (
      PARTITION BY "Name", "Field" ORDER BY "Timestamp" DESC
    ) = 1
  `;

  try {
    const pumpRows = await query(pumpSql);
    for (const row of pumpRows) {
      results.push({
        asset: row.Name,
        sensor: row.Field,
        value: parseFloat(row.Value),
        timestamp: row.Timestamp,
        unit: extractUnit(row.Field),
      });
    }
  } catch (e) {
    console.error("[Connect] Pump query failed:", e);
  }

  // Trucks
  const truckList = MONITORED_TRUCKS.map((a) => `'${a}'`).join(",");
  const truckSensorList = TRUCK_SENSORS.map((s) => `'${s}'`).join(",");
  const truckSql = `
    SELECT "Name", "Field", "Value", "Timestamp"
    FROM AVEVA_CLD_DATA."${CLD_SCHEMA}"."${TRUCK_TABLE}"
    WHERE "Name" IN (${truckList})
      AND "Field" IN (${truckSensorList})
      AND "Timestamp" >= DATEADD(hour, -1, CURRENT_TIMESTAMP())
    QUALIFY ROW_NUMBER() OVER (
      PARTITION BY "Name", "Field" ORDER BY "Timestamp" DESC
    ) = 1
  `;

  try {
    const truckRows = await query(truckSql);
    for (const row of truckRows) {
      results.push({
        asset: row.Name,
        sensor: row.Field,
        value: parseFloat(row.Value),
        timestamp: row.Timestamp,
        unit: extractUnit(row.Field),
      });
    }
  } catch (e) {
    console.error("[Connect] Truck query failed:", e);
  }

  return results;
}

export async function getAssetHistory(
  asset: string,
  sensor: string,
  hours: number = 24
): Promise<TimeSeriesPoint[]> {
  const table = asset.startsWith("PMP-") ? PUMP_TABLE : TRUCK_TABLE;
  const sql = `
    SELECT
      DATE_TRUNC('hour', "Timestamp") AS hour_ts,
      AVG("Value") AS avg_value
    FROM AVEVA_CLD_DATA."${CLD_SCHEMA}"."${table}"
    WHERE "Name" = '${asset}'
      AND "Field" = '${sensor}'
      AND "Timestamp" >= DATEADD(hour, -${hours}, CURRENT_TIMESTAMP())
    GROUP BY hour_ts
    ORDER BY hour_ts
  `;
  const rows = await query(sql);
  return rows.map((row) => ({
    timestamp: row.HOUR_TS,
    value: parseFloat(row.AVG_VALUE),
  }));
}

// ─── Utilities ───────────────────────────────────────────────────────────────
function extractUnit(attribute: string): string {
  const match = attribute.match(/Value\s+(.+)$/);
  return match ? match[1] : "";
}

// ─── Session Token via REST Login ────────────────────────────────────────────
let cachedToken: string = "";
let tokenExpiry: number = 0;

export async function refreshSessionToken(): Promise<string> {
  // Method 1: Extract token from SDK connection internals
  const conn = getConnection() as any;
  try {
    // snowflake-sdk stores the token in various internal locations
    const possiblePaths = [
      conn?.getTokens?.()?.masterToken,
      conn?.getTokens?.()?.sessionToken,
      conn?.getTokens?.()?.token,
      conn?.connectionConfig?.masterToken,
      conn?.connectionConfig?.sessionToken,
      conn?.sf?.snowflakeService?.connectionConfig?.masterToken,
      conn?.sf?.snowflakeService?.connectionConfig?.sessionToken,
      conn?.sf?.tokenInfo?.masterToken,
      conn?.sf?.tokenInfo?.sessionToken,
    ];
    
    for (const token of possiblePaths) {
      if (token && typeof token === 'string' && token.length > 50) {
        cachedToken = token;
        tokenExpiry = Date.now() + 3600000;
        console.log(`[Token] Extracted from SDK (length: ${token.length})`);
        return cachedToken;
      }
    }
    
    // Try iterating all keys on the connection for any token-like string
    const allKeys = Object.keys(conn);
    for (const key of allKeys) {
      const val = conn[key];
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        const subKeys = Object.keys(val);
        for (const sk of subKeys) {
          if ((sk.toLowerCase().includes('token') || sk.toLowerCase().includes('master')) 
              && typeof val[sk] === 'string' && val[sk].length > 50) {
            cachedToken = val[sk];
            tokenExpiry = Date.now() + 3600000;
            console.log(`[Token] Found via conn.${key}.${sk} (length: ${val[sk].length})`);
            return cachedToken;
          }
        }
      }
    }
    console.log("[Token] SDK paths exhausted, trying REST login...");
  } catch (e: any) {
    console.log("[Token] SDK extraction error:", e.message);
  }

  // Method 2: REST login
  const account = process.env.SNOWFLAKE_ACCOUNT || "SFSENORTHAMERICA-POLARIS1";
  const loginUrl = `https://${account.toLowerCase()}.snowflakecomputing.com/session/v1/login-request`;

  try {
    const response = await fetch(loginUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        data: {
          ACCOUNT_NAME: account,
          LOGIN_NAME: process.env.SNOWFLAKE_USER || "nthomas",
          PASSWORD: process.env.SNOWFLAKE_PASSWORD || "",
          CLIENT_APP_ID: "ConnectOrchestrator",
          CLIENT_APP_VERSION: "1.0.0",
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("[Token] REST login failed:", response.status, errText.slice(0, 200));
      return "";
    }

    const data = await response.json();
    if (data?.data?.token) {
      cachedToken = data.data.token;
      tokenExpiry = Date.now() + 3600000;
      console.log("[Token] Session token acquired via REST login");
      return cachedToken;
    }

    console.error("[Token] No token in REST login response:", JSON.stringify(data).slice(0, 200));
  } catch (e: any) {
    console.error("[Token] REST login exception:", e.message);
  }
  
  // Method 3: Use SDK to issue a token query (the SDK CAN reach Snowflake)
  try {
    console.log("[Token] Trying token via SDK SQL query...");
    const rows = await query("SELECT SYSTEM$GENERATE_SCIM_ACCESS_TOKEN() AS TOKEN");
    if (rows[0]?.TOKEN) {
      // This won't work for agents but let's log what we get
      console.log("[Token] SCIM token approach:", rows[0].TOKEN?.slice(0, 20));
    }
  } catch (e: any) {
    console.log("[Token] SCIM approach failed:", e.message?.slice(0, 100));
  }

  return "";
}

export function getSessionToken(): string {
  return cachedToken;
}

export async function ensureToken(): Promise<string> {
  if (!cachedToken || Date.now() > tokenExpiry - 60000) {
    return refreshSessionToken();
  }
  return cachedToken;
}

export function getAccountUrl(): string {
  const account = process.env.SNOWFLAKE_ACCOUNT || "SFSENORTHAMERICA-POLARIS1";
  return `https://${account.toLowerCase()}.snowflakecomputing.com`;
}
