# Research Autopsy

**Read between the claims.** Research Autopsy is Areeba Azam’s early-stage paper-review workspace. It turns a paper into findings you can check against the text: what the authors measured, how they tested it, where their evidence stops, and what might be worth investigating next.

[Open the interactive website](https://areebaaazam.github.io/Research-Autopsy/) · [Run the local app](#run-the-local-app)

## What you can try

| Capability | Public website | Local app |
| --- | --- | --- |
| Inspect the source behind a finding | Three review lenses with selectable source highlights in a fictional wayfinding study | Extract structured information and review candidate findings against passages from a PDF |
| Question the methods | A worked example separates an observed difference from a causal claim | Inspect methods, numerical claims and experimental assumptions |
| Find a next research question | An example gap shows why the study cannot answer a question about low light | Explore possible research gaps and overlap with your own ideas; verify novelty separately |
| Use a document or AI provider | No upload, account, analytics or model calls | Process documents locally with a separate backend; optional configured providers may receive extracted text |

The public website is a hand-authored walkthrough, not a hosted copy of the analysis engine. The local app is in early development. Treat suggested findings as prompts for human review, not as proof of novelty, paper quality or research integrity.

## Architecture

| Layer | Technologies | Role |
| --- | --- | --- |
| Public website | HTML, CSS, JavaScript; GitHub Pages | Animated project overview and review demo; no server-side processing |
| Local workspace | React 19, TypeScript, Vite, Tailwind 4 | Document review, candidate gaps, methods and evidence inspection |
| Local API | Node.js, Express 5, PDF text extraction | Accepts documents, extracts passages and returns structured analysis |
| Analysis modes | Heuristics; optional Groq, Google Gemini or OpenAI provider | Surfaces candidate findings for reviewer verification |

## Run the local app

Install the dependencies from the repository root:

```sh
npm ci
npm ci --prefix server
```

Optional: set one provider key in `server/.env`, such as `GROQ_API_KEY=gsk_your_key_here`, `GOOGLE_API_KEY=your-key`, or `OPENAI_API_KEY=your-key`. Do not commit keys. Only use a provider with documents you are allowed to share with that provider.

Start the backend and then start the frontend in a second terminal:

```sh
# Terminal 1, from the repository root
npm start --prefix server

# Terminal 2, from the repository root
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), upload a PDF, and explore the review modules. Survey papers are a good place to start.

## Tests

```sh
npm test
```

The test suite covers quotation validation, text polish, numerical audit, gap extraction, and error handling. A survey regression suite expects the local fixture `server/uploads/survey-extracted.txt`; it is not in this public repository. Run `npm test -- src` to run the frontend suites alone.

## Rights and permissions

© 2026 Areeba Azam. All rights reserved for Areeba-owned original website materials. [The website rights notice](https://areebaaazam.github.io/Research-Autopsy/RIGHTS.txt) does not grant permission to reuse its code. Existing license metadata and terms for earlier code and third-party dependencies are unchanged.
