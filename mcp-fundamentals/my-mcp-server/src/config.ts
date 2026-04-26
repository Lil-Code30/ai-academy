import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const EnvSchema = z.object({
  API_KEY: z.string().describe("The API key for accessing the weather service"),
  API_BASE_URL: z
    .string()
    .default("https://api.openweathermap.org/data/2.5/weather")
    .describe("The base URL for the weather API"),
  PORT: z.coerce
    .number()
    .default(3000)
    .describe("The port to run the MCP server on"),
});

// Parse and validate environment variables using the schema defined above. This will throw an error if any required variables are missing or invalid.
export const config = EnvSchema.parse(process.env);
