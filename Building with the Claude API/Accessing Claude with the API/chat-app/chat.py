import os
from dotenv import load_dotenv
from anthropic import Anthropic

# load env variables
load_dotenv()

client = Anthropic(api_key=os.getenv("ANTHROPIC_COURSE_API_KEY"))
model = "claude-sonnet-4-6"

message = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": "Whats is Computer science?"
        }
    ]
)

# The complete reponse output
print(message)

# Just the message output
print(message.content[0].text)