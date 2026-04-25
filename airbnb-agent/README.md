# Build Your AI Agent with MCPs using Ollama & Pydantic AI (Mac / Local)

> From [AMD AI Academy](https://academy.amd.com/), adapted for local use with Ollama and Pydantic AI.

## Step 1: Set Up Ollama & Pull a Model

First, make sure Ollama is installed and running:

```bash
brew install ollama
ollama serve
```

Now pull a model. Qwen3 is a good match for the original workshop since it supports tool calling well. Pick based on your RAM:

```bash
# 8GB RAM minimum — smaller but capable
ollama pull qwen3:8b

# 16GB+ RAM — better reasoning
ollama pull qwen3:14b

# 32GB+ RAM — closest to the original workshop
ollama pull qwen3:30b
```

Verify it's working:

```bash
curl http://localhost:11434/v1/models
```

## Step 2: Install Dependencies

```bash
pip install pydantic-ai-slim openai
pip install mcp-server-time
```
