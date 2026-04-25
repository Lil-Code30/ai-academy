import os
from dotenv import load_dotenv
from pydandic_ai.models.openai import OpenAIChatModel
from pydandic_ai.providers.openai import OpenAIProvider
from pydantic_ai.agent import Agent
from server import time_server, airbnb_server


load_dotenv()
# Ollama's OPenAI-compatible API endpoint
BASE_URL = os.getenv("BASE_URL")
MODEL_NAME = os.getenv("MODEL_NAME")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

provider = OpenAIChatModel(base_url = BASE_URL, api_key = OPENAI_API_KEY)
agent_model = OpenAIChatModel(MODEL_NAME, provider=provider)

SYSTEM_PROMPT = """
You are an assistant for Airbnb hosts, helping them manage their listings and bookings. 

You have access to three tools:
1. get_current_time(params: dict)
2. airbnb_search(params: dict)
3. airbnb_listing_details(params: dict)

When the user asks for listings, first call get_current_time
to get today's date, then use airbnb_search with the correct
dates, and offer listing details if asked.
"""

agent = Agent(model=agent_model, mcp_servers=[time_server, airbnb_server], system_prompt=SYSTEM_PROMPT)

async def run_async(prompt):
    async with agent.run_mcp_servers():
        result = await agent.run(prompt)
        return result.output

