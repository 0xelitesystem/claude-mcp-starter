/**
 * Minimal MCP server in TypeScript.
 *
 * Three reference tools demonstrating the input/output shapes you'll
 * encounter writing real tools. Delete them, add your own, ship.
 *
 * Wire format: JSON-RPC over stdio. The SDK handles serialization;
 * we just declare tools.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// ---------------------------------------------------------------------------
// Server instance.
// The name and version are surfaced to the client (Claude, Cursor, etc.) so
// users see which MCP server they are talking to.
// ---------------------------------------------------------------------------
const server = new McpServer({
  name: "starter-node",
  version: "1.0.0"
});

// ---------------------------------------------------------------------------
// Tool 1: echo
// Pattern: pure input, plain text output.
// The simplest possible tool. Useful as a sanity check that the wire is open.
// ---------------------------------------------------------------------------
server.tool(
  "echo",
  "Echo back the provided message. Use this to verify the MCP server is reachable.",
  {
    message: z.string().describe("The message to echo back.")
  },
  async ({ message }) => ({
    content: [{ type: "text", text: message }]
  })
);

// ---------------------------------------------------------------------------
// Tool 2: current_time
// Pattern: no input, formatted output.
// Demonstrates that input schemas can be empty.
// ---------------------------------------------------------------------------
server.tool(
  "current_time",
  "Return the current time in ISO 8601 format (UTC).",
  {},
  async () => ({
    content: [{ type: "text", text: new Date().toISOString() }]
  })
);

// ---------------------------------------------------------------------------
// Tool 3: word_count
// Pattern: input validation, structured analysis, multi-line text output.
// Real tools typically follow this shape.
// ---------------------------------------------------------------------------
server.tool(
  "word_count",
  "Count characters, words, and lines in a string of text. Useful for checking content length.",
  {
    text: z.string().describe("The text to analyze.")
  },
  async ({ text }) => {
    const chars = text.length;
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    const lines = text === "" ? 0 : text.split(/\r\n|\r|\n/).length;
    const summary = `Characters: ${chars}\nWords: ${words}\nLines: ${lines}`;
    return {
      content: [{ type: "text", text: summary }]
    };
  }
);

// ---------------------------------------------------------------------------
// Connect over stdio.
// stdout is reserved for protocol traffic; never console.log() to stdout
// in an MCP server. Use console.error() for diagnostics, which goes to stderr.
// ---------------------------------------------------------------------------
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("starter-node MCP server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
