from pathlib import Path
import os
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent

# Load environment variables
load_dotenv(BASE_DIR / ".env")

# Application information
APP_NAME = "Personal AI Assistant"
APP_VERSION = "1.0.0"

# Groq configuration
GROQ_API_KEY = os.getenv("LLM_API_KEY")

# Initial model
GROQ_MODEL = "openai/gpt-oss-120b"

# Chat configuration
SYSTEM_PROMPT = """
You are a helpful personal AI assistant.

Your responsibilities:
- Answer clearly and accurately.
- Keep answers concise and include only relevant information.
- Use one sentence when it fully answers the question.
- Be friendly.
"""
