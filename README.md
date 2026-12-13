EcoLLM – EcoMind AI | EcoRAG

An interactive, browser-based AI learning platform designed to make document-based learning smarter, faster, and more engaging.

Features

- PDF and document text extraction using PDF.js and browser-native parsing.
- Custom document retrieval engine using TF-IDF, stemming, and exact-phrase matching.
- Relevant sentence ranking with page references and confidence scores.
- Interactive flashcards, quizzes, and gamified learning.
- Explainable analytics dashboards with visualizations.
- Client-side processing for improved document privacy.

Tech Stack

- Frontend: React 19, TypeScript
- Styling: Tailwind CSS v4
- PDF Processing: PDF.js, Web Workers
- Retrieval: Custom TypeScript TF-IDF engine
- Charts: Recharts
- Animations & Icons: Motion, Lucide React
- Build Tool: Vite 6

Architecture

EcoRAG uses a client-side architecture. Documents are processed in the browser, divided into overlapping text chunks, and searched using a custom retrieval engine. Relevant content is ranked and presented with source page references, reducing reliance on backend infrastructure and external AI services.

Getting Started

npm install
npm run dev

Open the local URL provided by Vite in your browser.

Build

npm run build
