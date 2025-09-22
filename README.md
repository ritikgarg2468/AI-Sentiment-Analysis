# Sentiment Analyzer AI (Docker Compose)

## Overview
A simple full-stack sentiment analysis app:
- Frontend: React
- Backend: Node.js + Express
- AI Model Service: FastAPI (scikit-learn logistic regression)
- Orchestrated with Docker Compose

## Run
1. Ensure Docker & Docker Compose are installed.
2. From the project root run:
   ```
   docker-compose up --build
   ```
3. Open http://localhost:3000

## Notes
- The AI model is trained during the ai_model container build (simple sample dataset).
- For production, replace with a better dataset and model, and consider GPU inference.
