import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "my-mcp-server",
  version: "0.1.0",
  description: "A simple MCP server implemented in TypeScript",
});

// tools, resources, and promts here

// Start listening via stdio
const transport = new StdioServerTransport();
await server.connect(transport);
