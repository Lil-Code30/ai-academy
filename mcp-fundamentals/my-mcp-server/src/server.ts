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
    inputSchema: {
      city: z.string().describe("The name of the city to get the weather for"),
      units: z
        .enum(["metric", "imperial"])
        .default("metric")
        .describe("The units to use for the temperature"),
    },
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

// Exposing Resources
// Resources are readable data with a URI. Good for configuration, documentation, or snapshots:`
server.registerResource(
  "api_documentation",
  "https://openweathermap.org/api/one-call-3?collection=one_call_api_3.0",
  {
    description: "API documentation for the weather service",
    mimeType: "text/html",
  },
  async () => ({
    contents: [
      {
        uri: "https://openweathermap.org/api/one-call-3?collection=one_call_api_3.0",
        text: "API documentation for the weather service",
      },
    ],
  }),
);

// Exposing Prompt Templates
// Prompts let the AI start structured interactions using a template you define:
server.registerPrompt(
  "analyze_data",
  {
    description: "A prompt template for analyzing weather data",
    argsSchema: { data: z.string().describe("The weather data to analyze") },
  },
  async ({ data }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `You are a helpful assistant that analyzes weather data. Here is the data to analyze: ${data}`,
        },
      },
    ],
  }),
);

// Start listening via stdio
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("MCP server is running and listening for requests...");
