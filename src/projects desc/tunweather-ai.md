github: https://github.com/azizwhibi/TunWeatherAi

# TunWeather AI

## Overview

TunWeather AI is a multilingual, document-grounded weather assistant for Tunisia that answers in English, French and Arabic with page-level citations. It pulls real forecasts from Open-Meteo for seven Tunisian cities, builds per-language PDF reports and FAISS vector indexes, and streams grounded answers through a Streamlit chat interface that refuses questions outside the retrieved reports.

## Tech Stack

- **Python**: Core pipeline and RAG service
- **Streamlit**: Chat interface
- **LangChain**: Retrieval and prompt orchestration
- **FAISS**: Per-language vector indexes
- **Sentence Transformers**: Multilingual MiniLM embeddings
- **OpenRouter**: Grounded answer generation
- **Open-Meteo**: Weather forecast data
- **PyMuPDF**: PDF text extraction
- **Playwright**: Chromium PDF rendering
- **Jinja2**: Report templates
- **Pytest**: Offline test suite
- **Ruff**: Linting

## ✨ Features

- Current conditions, 7-day forecasts and 10-year climate normals for seven Tunisian cities
- Generated PDF weather reports in English, French and Arabic
- Per-language FAISS indexes with multilingual sentence-transformer embeddings
- Streamlit chat UI with expandable page-level source citations
- Answers refuse questions that fall outside the retrieved report context
- Daily corpus refresh scheduled for 06:00 Africa/Tunis with tests before commit
- Offline pytest suite with deterministic fixtures and mocked LLM calls
