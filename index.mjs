#!/usr/bin/env node

/**
 * AIWebsiteDirectory MCP Server (stdio bridge)
 * Connects local MCP clients (Claude Desktop, Cursor, Windsurf, Antigravity)
 * to the hosted AIWebsiteDirectory.com MCP endpoint over JSON-RPC 2.0.
 */

import readline from "readline";

const API_BASE_URL = (process.env.AIWD_API_BASE_URL || "https://aiwebsitedirectory.com").replace(/\/+$/, "");
const API_KEY = (process.env.AIWD_API_KEY || "").trim();

async function forwardJsonRpc(payload) {
  const headers = {
    "Content-Type": "application/json",
  };
  if (API_KEY) {
    headers["x-api-key"] = API_KEY;
  }

  const url = API_KEY
    ? `${API_BASE_URL}/mcp?key=${encodeURIComponent(API_KEY)}`
    : `${API_BASE_URL}/mcp`;

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    return {
      jsonrpc: "2.0",
      id: payload?.id ?? null,
      error: {
        code: -32000,
        message: `HTTP ${res.status}: ${text || res.statusText}`,
      },
    };
  }

  return await res.json();
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

rl.on("line", async (line) => {
  if (!line || !line.trim()) return;
  try {
    const request = JSON.parse(line.trim());
    const response = await forwardJsonRpc(request);
    process.stdout.write(JSON.stringify(response) + "\n");
  } catch (err) {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32700,
          message: `Parse error: ${err.message}`,
        },
      }) + "\n"
    );
  }
});

process.on("SIGINT", () => process.exit(0));
process.on("SIGTERM", () => process.exit(0));
