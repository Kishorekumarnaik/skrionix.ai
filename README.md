# Personal AI Assistant

A command-line assistant that chats through Groq and can show the five latest messages from a Gmail account.

## Requirements

- Python 3.10 or newer
- A Groq API key
- Google OAuth desktop-app credentials for Gmail access

## Local setup

1. Create and activate a virtual environment.
2. Install dependencies with `pip install -r requirements.txt`.
3. Copy `.env.example` to `.env` and set `LLM_API_KEY` to your Groq API key.
4. Put your Google OAuth desktop-app file at the project root as `credentials.json`.
5. Run `python main.py`. On the first run, Google opens a browser for Gmail authorization and the app saves `token.json` locally.

The Gmail permission is read-only. Keep `.env`, `credentials.json`, and `token.json` private; they are excluded by `.gitignore`.

## GitHub and deployment

Commit the source files, `requirements.txt`, this README, `.gitignore`, and `.env.example`. Do not commit `.env`, `credentials.json`, `token.json`, `.venv`, or Python cache files.

GitHub is the source-code host for this project; GitHub Pages cannot run this Python command-line app. The current Gmail sign-in uses a local browser callback, so a hosted server needs a web OAuth callback and secure secret storage before it can use Gmail. The app can still run locally after the repository is cloned and configured as above.
