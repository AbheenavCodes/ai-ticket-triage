# AI Ticket Triage System

## Overview
This is a full-stack application that analyzes support tickets using rule-based logic (no external AI APIs).

## Features
- Ticket classification (Billing, Technical, Account, Feature Request, Other)
- Priority assignment (P0–P3)
- Urgency detection
- Keyword extraction
- Confidence scoring
- Ticket storage using SQLite
- UI to submit and view tickets

## Tech Stack
- Backend: Node.js, Express
- Database: SQLite
- Frontend: HTML, JavaScript

## How to Run

### Backend
cd backend  
node server.js  

### Frontend
Open frontend/index.html using Live Server

## API Endpoints

### POST /tickets/analyze
Input:
{
  "message": "My payment failed and it's urgent"
}

Output:
- category
- priority
- keywords
- confidence
- urgency

### GET /tickets
Returns all stored tickets

## Custom Rule
If the ticket contains the word "refund", it is automatically assigned priority P0.

## Design Decisions
- Used keyword-based logic instead of external AI APIs
- SQLite chosen for simplicity
- Simple UI for faster implementation

## Limitations
- Basic rule-based logic
- Minimal UI
- No authentication

## Future Improvements
- Use NLP/ML models
- Improve UI with React
- Add filtering/search

## Reflection
This project helped me understand API design, database integration, and basic NLP logic. Given more time, I would improve accuracy and UI.