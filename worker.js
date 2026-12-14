const MAX_BODY_BYTES = 65536;
const MAX_ITEMS = 500;
const MAX_DELETED = 5000;

function jsonResponse(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers }
  });
}

function normalizeData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data) ||
      !Array.isArray(data.items) || !Array.isArray(data.deleted)) {
    throw new Error("Expected items and deleted arrays");
  }
  if (data.items.length > MAX_ITEMS || data.deleted.length > MAX_DELETED) {
    throw new Error("Too many homework records");
  }

  const items = data.items.map(item => {
    if (!item || typeof item !== "object" || Array.isArray(item) ||
        !Number.isSafeInteger(item.id) || item.id < 0 ||
        typeof item.sub !== "string" || item.sub.length > 200 ||
        typeof item.text !== "string" || item.text.length > 2000 ||
        typeof item.due !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.due) ||
        typeof item.done !== "boolean" ||
        !Number.isFinite(item.updatedAt) ||
        (item.sourceDevice != null && typeof item.sourceDevice !== "string")) {
      throw new Error("Invalid homework record");
    }
    return item;
  });

  const deleted = data.deleted.map(id => {
    if (!/^\d+$/.test(String(id))) throw new Error("Invalid deleted record id");
    return String(id);
  });
  return { items, deleted };
}

function mergeData(current, incoming) {
  const deleted = new Set([...current.deleted, ...incoming.deleted].map(String));
  const byId = new Map();
  for (const item of [...current.items, ...incoming.items]) {
    const id = String(item.id);
    if (deleted.has(id)) continue;
    const previous = byId.get(id);
    if (!previous || Number(item.updatedAt) >= Number(previous.updatedAt)) byId.set(id, item);
  }
  return {
    items: [...byId.values()].filter(item => !deleted.has(String(item.id))),
    deleted: [...deleted]
  };
}

function corsHeaders(origin, allowedOrigins) {
  if (!origin || !allowedOrigins.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

export class SyncRoom {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    if (request.method === "GET") {
      const data = await this.state.storage.get("homework") || { items: [], deleted: [] };
      return jsonResponse(data);
    }
    if (request.method !== "POST") return jsonResponse({ error: "Method not allowed" }, 405);

    let incoming;
    try {
      const bytes = await request.arrayBuffer();
      if (bytes.byteLength > MAX_BODY_BYTES) return jsonResponse({ error: "Payload too large" }, 413);
      incoming = normalizeData(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (error) {
      return jsonResponse({ error: error.message || "Invalid JSON" }, 400);
    }

    const merged = await this.state.storage.transaction(async transaction => {
      const current = await transaction.get("homework") || { items: [], deleted: [] };
      const result = mergeData(current, incoming);
      await transaction.put("homework", result);
      return result;
    });
    return jsonResponse(merged);
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const allowedOrigins = String(env.ALLOWED_ORIGIN || "")
      .split(",").map(value => value.trim()).filter(Boolean);
    const headers = corsHeaders(origin, allowedOrigins);

    if (origin && !allowedOrigins.includes(origin)) {
      return jsonResponse({ error: "Origin not allowed" }, 403);
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (new URL(request.url).pathname !== "/sync") {
      return jsonResponse({ error: "Not found" }, 404, headers);
    }
    if (!["GET", "POST"].includes(request.method)) {
      return jsonResponse({ error: "Method not allowed" }, 405, headers);
    }

    const match = /^Bearer ([A-Za-z0-9_-]{20,128})$/.exec(request.headers.get("Authorization") || "");
    if (!match) return jsonResponse({ error: "Valid sync code required" }, 401, headers);

    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(match[1]));
    const roomId = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
    const id = env.SYNC_ROOMS.idFromName(roomId);
    const room = env.SYNC_ROOMS.get(id);
    const body = request.method === "POST" ? await request.arrayBuffer() : undefined;
    const internalRequest = new Request("https://sync.internal/data", {
      method: request.method,
      body
    });
    const response = await room.fetch(internalRequest);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: { ...Object.fromEntries(response.headers), ...headers }
    });
  }
};
