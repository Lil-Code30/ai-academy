import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "my-mcp-server",
  version: "0.1.0",
  description: "A simple MCP server implemented in TypeScript",
});

const API_KEY = "your_openweathermap_api_key_here"; // Replace with your OpenWeatherMap API key

// Define a simple tool
// Tools are the heart of MCP. Use Zod to define and validate inputs. The AI will use your schema to know what it can send:
server.tool(
  "get_weather", // tool name
  "Fetch current weather for a city", // description (shown to AI)
  {
    city: z.string().describe("The city name"),
    units: z.enum(["metric", "imperial"]).default("metric"),
  },
  async ({ city, units }) => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${units}&appid=${API_KEY}`,
    );
    const data = await res.json();
    return {
      content: [
        {
          type: "text",
          text: `${data.name}: ${data.main.temp}°, ${data.weather[0].description}`,
        },
      ],
    };
  },
);

// Start listening via stdio
const transport = new StdioServerTransport();
await server.connect(transport);
console.error("MCP server is running and listening for requests...");
