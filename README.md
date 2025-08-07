# Gemini + LangChain PDF RAG

This is a simple Node.js project demonstrating Retrieval-Augmented Generation (RAG) using **LangChain** and **Google Gemini** on a PDF file.

---

## Project Overview

- Loads a PDF (`sample.pdf`)
- Generates embeddings using Gemini
- Stores them in an in-memory vector store
- Answers questions based on the PDF content using Gemini

You can replace the default `sample.pdf` with your own file by updating the path in `main.ts`.

If needed, you can customize the prompt inside `rag.chain.ts`.

---

## How to Run

### Prerequisites

- Node.js `v22.15.0` (or run `nvm use 22.15.0`)
- Add your Gemini API key in a `.env` file:

```
GEMINI_API_KEY=your_api_key_here
```

### Install and Start

```bash
npm install
npm start
```

> This runs the command: `npx tsx src/main.ts`

---
