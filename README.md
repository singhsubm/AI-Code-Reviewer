# AI Code Reviewer

An AI-assisted code review prototype built with React, Vite, Node.js, Express, and Google's Gen AI SDK.

**Live demo:** https://ai-code-reviewer-wheat-nine.vercel.app

<p align="center">
  <img src="https://i.postimg.cc/DZjr3jc7/app-preview.png" alt="AI Code Reviewer preview" width="700" />
</p>

## What it does

Submit source code through the web interface and request a structured review. The backend asks Gemini to focus on concrete correctness, security, reliability, performance, and maintainability findings.

The model output is advisory. It is not a substitute for running tests, static analysis, dependency checks, or a human review.

## Stack

- Frontend: React, Vite, Tailwind CSS, Prism.js, React Markdown
- Backend: Node.js, Express, `@google/genai`
- Model: `gemini-2.5-flash` by default; override with `GEMINI_MODEL`

## Run locally

### Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
GEMINI_API_KEY=your_google_genai_api_key
GEMINI_MODEL=gemini-2.5-flash
ALLOWED_ORIGINS=http://localhost:5173
```

Start the API:

```bash
npm start
```

The API listens on port `3000`. `GET /` is a health endpoint.

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

## API

`POST /ai/post-response`

```json
{
  "code": "function add(a, b) { return a + b; }"
}
```

A successful response is JSON: `{ "review": "..." }`. Invalid input returns HTTP 400. The backend accepts only non-empty string code up to 50,000 characters, and JSON request bodies are limited to 100 KB.

## Configuration

| Variable | Required | Description |
|---|---:|---|
| `GEMINI_API_KEY` | Yes | Google Gen AI API key; kept on the backend only |
| `GEMINI_MODEL` | No | Model identifier; defaults to `gemini-2.5-flash` |
| `ALLOWED_ORIGINS` | No | Comma-separated browser origins permitted by CORS; defaults to local Vite origin |

For deployment, set `ALLOWED_ORIGINS` to the exact frontend origin(s), such as your Vercel domain. Do not use a wildcard origin for a production API.

## Tests

```bash
cd Backend
npm test
```

The backend validation tests use Node's built-in test runner and do not call the model API.

## Limitations and safe use

- Reviews depend on model output and may be incomplete or incorrect.
- The API does not execute submitted code.
- Do not submit secrets, credentials, private keys, or proprietary source code.
- Production deployment should add rate limiting, monitoring, and abuse controls.

## License

MIT. See [LICENSE](LICENSE).
