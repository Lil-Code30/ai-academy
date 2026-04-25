from datetime import datetime
from pydantic_ai.mcp import Tool

@Tool
def get_current_date():
    """Return the current date/time as an ISO-formatted string."""
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")