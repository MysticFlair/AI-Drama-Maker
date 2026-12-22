# AI Drama Maker — Version 2 Starter

This is a web-app starter with a responsive interface and a server-side OpenAI API integration.
It generates text packages (story bible, character profiles, episode outline/scripts, and Flow/Veo prompts). It does **not** generate videos or connect directly to Google Flow.

## Requirements
- Node.js 20+ (recommended)
- An OpenAI API account and API key with API billing/usage enabled
- Terminal / command prompt

## Setup
1. Extract this ZIP.
2. Open a terminal in the extracted `ai_drama_maker_v2` folder.
3. Install dependencies:
   `npm install`
4. Create your environment file by copying `.env.example` to `.env`.
5. Put your secret API key in `.env`:
   `OPENAI_API_KEY=your_api_key_here`
6. Start:
   `npm start`
7. Open `http://localhost:3000` in Chrome.

**Never put your API key in `public/index.html`, browser JavaScript, screenshots, or a public repository.**

## Model configuration
The starter defaults to `gpt-6` via `OPENAI_MODEL`. Set the model name available to your API account in `.env` if needed. API model availability can differ from the ChatGPT model picker.

## Before public launch
Add authentication, database-backed project saving, per-user rate limits and quotas, request validation, logging, abuse prevention, terms/privacy pages, payment/subscription handling, and a deployment platform. Do not sell unlimited generations before measuring API costs. Test and configure the AI model/API before accepting customers.

## Project files
- `public/index.html` — responsive app interface
- `server.js` — secure server-side API route
- `.env.example` — environment configuration template
- `package.json` — Node dependencies and run scripts
- Cloudflare deployment update.
