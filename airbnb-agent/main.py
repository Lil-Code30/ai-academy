import asyncio
from ai_agent import run_async

async def main():
    response = await run_async(
        "Find a place to stay in Vancouver "
        "for next Sunday for 3 nights for 2 adults"
    )
    print(response)

if __name__ == "__main__":
    asyncio.run(main())