# node-server

Minimal MCP server in TypeScript using the official `@modelcontextprotocol/sdk`. Exposes three reference tools over stdio. Replace the tools with your own.

## Install

```bash
cd node-server
npm install
```

## Build and run

```bash
npm run build
npm start
```

The server reads JSON-RPC messages from stdin and writes responses to stdout. Errors and logs go to stderr only (stdout is reserved for protocol traffic).

## Develop

```bash
npm run dev
```

Runs `tsx` against `src/index.ts` directly, no build step required.

## Wire into Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "starter-node": {
      "command": "node",
      "args": ["/absolute/path/to/node-server/dist/index.js"]
    }
  }
}
```

Restart Claude Desktop. The three reference tools (`echo`, `current_time`, `word_count`) appear in the tool picker.

## Wire into Claude Code

```bash
claude mcp add starter-node node /absolute/path/to/node-server/dist/index.js
```

## Adding your own tool

Open `src/index.ts`. Each tool is registered with `server.tool()`:

```typescript
server.tool(
  "your_tool_name",
  "What this tool does (shown to the model).",
  {
    param_name: z.string().describe("What this parameter is")
  },
  async ({ param_name }) => {
    const result = doYourThing(param_name);
    return {
      content: [{ type: "text", text: result }]
    };
  }
);
```

Three rules for tool definitions:

1. The description is what the model reads when deciding whether to call the tool. Be specific. "Search files in the current project by name pattern" beats "Search."
2. Use Zod schemas for inputs. Validation is automatic; bad inputs return an error before your handler runs.
3. Return content blocks, not raw values. The wire format expects `{type, text}` or `{type, image, ...}`.

## Errors

Throw a regular `Error` from the handler. The SDK serializes it into a tool error response. The model sees the error message and can react.

## Testing your server without Claude

```bash
npx @modelcontextprotocol/inspector node dist/index.js
```

The Inspector is the official MCP debugging UI. It speaks the protocol, calls your tools, and shows raw request/response pairs.

## File map

```
node-server/
|-- package.json          # deps and scripts
|-- tsconfig.json         # TS config
|-- README.md             # this file
+-- src/
    +-- index.ts          # the server (~120 lines)
```
