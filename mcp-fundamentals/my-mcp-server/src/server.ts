import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { MyApiClient } from "./api-client.js";
import dotenv from "dotenv";

dotenv.config();

const server = new McpServer({
  name: "my-mcp-server",
  version: "0.1.0",
  description: "A simple MCP server implemented in TypeScript",
});

const api = new MyApiClient(process.env.API_KEY!);

// Define a simple tool
// Tools are the heart of MCP. Use Zod to define and validate inputs. The AI will use your schema to know what it can send:
server.registerTool(
  "get_weather",
  {
    description: "Get the current weather for a given city",
    inputSchema: z.object({
      city: z.string().describe("The name of the city to get the weather for"),
      units: z
        .enum(["metric", "imperial"])
        .default("metric")
        .describe("The units to use for the temperature"),
    }),
  },
  async ({ city, units }) => {
    const res = await api.get("/weather", { q: city, units });
    return {
      content: [
        {
          type: "text",
          text: `${res.name}: ${res.main.temp}°, ${res.weather[0].description}`,
        },
      ],
    };
  },
);

// Start listening via stdio
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("MCP server is running and listening for requests...");
