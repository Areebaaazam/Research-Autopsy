# Research Autopsy

AI-powered research paper analysis tool. Upload a PDF, and the app extracts structured information, identifies research gaps, checks idea novelty, stress-tests methodology, and more.

## Status

Early development. Core extraction and gap analysis work. Expect rough edges and incomplete features.

## Quick Start

```sh
# Install dependencies
cd server && npm install
cd .. && npm install

# Set API key (Groq, Google, or OpenAI)
#   gsk_...   → Groq (default)
#   AIza...   → Google Gemini
#   sk-...    → OpenAI
echo 'GROQ_API_KEY=gsk_your_key_here' > server/.env

# Start backend + frontend
cd server && node index.js &
cd .. && npm run dev
```

Open http://127.0.0.1:5173. The API binds to loopback only; do not expose this unauthenticated local tool through a public reverse proxy. Requests are restricted to local Hosts and same-origin browser access. Uploaded PDF/DOCX bytes are bounded and kept in memory during extraction, not stored by the API. Manuscript drafts still persist in this browser's local storage (not encrypted); use a private OS/browser profile and clear site data on shared devices. When a provider key is configured, relevant text may be sent to that provider; only configure a provider and submit manuscripts when authorized. The exported formatted LaTeX treats manuscript text as plain text; never compile untrusted manually authored LaTeX with shell escape enabled.

 Upload a PDF (survey papers work best) and explore the modules.

## Tests

```sh
npx vitest run
```

78 tests across 4 suites: quotation validation, text polish, numerical audit, and gap extraction + error handling.

## Tech

- Frontend: React 19, TypeScript, Vite, Tailwind 4
- Backend: Express 5, PDF text extraction
- AI: Groq (qwen), Google Gemini, or OpenAI