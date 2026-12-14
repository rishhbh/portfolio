# Rishabh Sharma — Developer Portfolio

A dual-tone editorial developer portfolio featuring EB Garamond, Inter, and JetBrains Mono typography, sharp rectangular geometry, and weighted sheet transitions. Built with React 18, TypeScript, Tailwind CSS, Framer Motion, and Lenis.

---

## ⚡ Tech Stack & Architecture

- **Frontend Core**: React 18 + TypeScript scaffolded with Vite.
- **Navigation & Motion**: Custom multi-panel History API routing with Framer Motion, Lenis smooth scroll, and dual-slot project transitions.
- **Styling**: Tailwind CSS + CSS variables alternating between light stone (`#f5f5f4`) and dark charcoal (`#1a1a1a`) route tones (see [client/DESIGN.md](client/DESIGN.md)).
- **Backend (`server/`)**: Node.js + Express + Resend contact dispatch endpoint protected with Helmet, CORS, and `express-rate-limit`.

---

## 📂 Core Projects

### 1. [Layerzero](https://github.com/rishhbh/layerzero)
AI-powered content summarization platform featuring a hybrid cloud/local LLM architecture.
* **Ingestion Pipeline**: Scraping web URLs via JSDOM and Mozilla Readability, parsing DOCX files with mammoth, and PDFs with pdfjs-dist via mimetype-based routing.
* **Hybrid Inference & Streaming**: Real-time SSE token streaming across Gemini 3.5 Flash, GPT OSS 120B (Cerebras), Sarvam 30B, or local Gemma 4 via Ollama.
* **Caching, Security & Infra**: Upstash Redis caching with SHA-256 fingerprinting (~98% latency reduction), Express.js v5 backend with HttpOnly JWT cookies, Zod validation, bcrypt, Upstash sliding-window rate limiting, Jest/Supertest with `mongodb-memory-server`, and Docker Compose on AWS EC2.

### 2. [purgeport](https://github.com/rishhbh/purgeport)
Zero-runtime-dependency CLI to inspect and cleanly terminate processes occupying network ports (`npx purgeport`).
* **Kernel Socket Inspection**: Queries bound ports via terse `lsof`, reads ownership and launch arguments via `ps`, and resolves binary paths through `/proc/<PID>/exe`.
* **Safe Termination**: Interactive `[y/n]` confirmation prompt via `node:readline` and graceful `SIGTERM` dispatch.

### 3. [JaaS](https://github.com/rishhbh/jaas)
Automated GitHub README auditor built with Bun, Express 5, and Groq GPT-OSS-120B.
* **Fetch & Roast Pipeline**: Extracts GitHub repo metadata and READMEs, caches SHA-256 evaluations in Upstash Redis for 24 hours, and enforces tiered sliding-window rate limits.
* **Stack**: Next.js 16, Bun, Express 5, Groq AI, Upstash Redis, MongoDB Atlas, Google OAuth 2.0, Cloudinary, and Docker Compose.

### 4. [Calculator](https://github.com/rishhbh/calculator)
A full-stack joke project that operates like a standard calculator, until the result equals `67`.
* **Stripe Wall**: Triggers an Express-backed Stripe Payment Intent checkout flow charging $67 to continue calculating.

---

## 🛠️ Development Setup

The project is structured as a monorepo with `client` and `server` workspaces.

### Installation
Clone the repository and install all dependencies (root, client, and server):
```bash
npm run install:all
```

### Environment Variables
Create a `.env` file in the `server` directory:
```env
RESEND_API_KEY=your_resend_api_key_here
CLIENT_URL=http://localhost:5173
```

### Dev Server
Spin up both the Vite client and Express server concurrently:
```bash
npm run dev
```

### Compilation & Build
Compile TypeScript and bundle static web assets for both client and server:
```bash
npm run build
```

---

## 🚀 Deployment

The frontend (`client/dist`) deploys as a static SPA (configured via `client/vercel.json` for SPA fallback), and the Express contact API (`server/`) deploys independently (with `VITE_API_URL` configured on the client).
