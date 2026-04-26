# Building MCP Servers Around APIs

A complete guide from zero to a production-ready Model Context Protocol server

> Notes are from claude.ai

---

## What is MCP?

MCP (Model Context Protocol) is an open standard developed by Anthropic that lets AI models like Claude securely connect to external tools, data sources, and services. Think of it as a universal plug — instead of building custom integrations for every AI system, you write one MCP server and any compatible AI can use it.

_Analogy: MCP is to AI what USB is to computers. One standard port, infinite devices._

> Check out [My First MCP Server](https://github.com/Lil-Code30/nws-mcp-server)

- **Without MCP**: Custom integration per AI model. Tight coupling, brittle code, duplicated effort.
- **With MCP**: One server, any AI. Standardized tools, resources, and prompts accessible everywhere.

---

## How MCP Works

![alt text](image.png)

### Communication Protocol

MCP uses **JSON-RPC 2.0** over either stdio (for local processes) or HTTP with Server-Sent Events (for remote servers). The AI sends a request like "call tool X with params Y", your server executes it and returns a result, and the AI uses that result to continue the conversation.

```json
// Example JSON-RPC message the AI sends to your server
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "get_user_profile",
    "arguments": { "user_id": "u_123" }
  }
}
```

---

## Core Concepts

### 1. Tools

Functions the AI can call. Like API endpoints — they take inputs and return outputs. E.g. "search_products", "create_task".

### 2. Resources

Data the AI can read, like files or database records. They have URIs and can be static or dynamic.

### 3. Prompts

Reusable prompt templates your server exposes. The AI can use them to start structured conversations.

### 4. Sampling

Lets your server ask the AI to generate text mid-operation. Advanced feature for complex workflows.

---

## Project Setup

```bash
mkdir my-mcp-server && cd my-mcp-server
npm init -y
npm install @modelcontextprotocol/sdk zod axios
npm install -D typescript @types/node tsx

```

### Deployment

#### Claude Desktop config (~/.config/claude/claude_desktop_config.json)

```json
// Claude Desktop config (~/.config/claude/claude_desktop_config.json)
{
  "mcpServers": {
    "my-api": {
      "command": "node",
      "args": ["/path/to/my-mcp-server/dist/server.js"],
      "env": {
        "API_KEY": "your_key_here",
        "API_BASE_URL": "https://api.openweathermap.org/data/2.5/weather",
        "PORT": "3000"
      }
    }
  }
}
```

#### HTTP transport (for remote deployment)

```ts
// HTTP transport (for remote deployment)
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import express from "express";
const app = express();
app.use(express.json());
app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });
  res.on("close", () => transport.close());
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});
app.listen(3000);
```

## Resources

- [Building Custom MCP Servers with TypeScript: A Complete Guide](https://pockit.tools/blog/building-custom-mcp-servers-typescript-complete-guide/)
