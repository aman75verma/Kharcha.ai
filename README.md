# Kharcha.ai - Expense & Finance Intelligence SaaS

## Overview
Track expenses, understand patterns, and get actionable financial insights.

## Tech Stack
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Database**: MongoDB

## Features (MVP)
- ✅ Expense Management (Add, Edit, Delete, List)
- ✅ Monthly Insights (Total, Category Breakdown)
- ✅ Filters (Month, Category, Date Range)
- ✅ Basic Dashboard

## API Endpoints
```
POST   /api/expenses          - Create expense
GET    /api/expenses          - List all expenses
GET    /api/expenses?month=   - Filter by month
GET    /api/expenses/summary  - Get summary stats
PUT    /api/expenses/:id      - Update expense
DELETE /api/expenses/:id      - Delete expense
```

## Data Model
```javascript
Expense {
  amount: Number,
  category: String,
  date: Date,
  note: String
}
```

## Setup
```bash
npm install
cp .env.example .env
# Configure MongoDB URI in .env
npm run dev
```

## Project Structure
```
src/
├── models/         - Mongoose schemas
├── routes/         - API routes
├── controllers/    - Business logic
├── config/         - Database config
├── app.js          - Express app
└── server.js       - Server entry

public/
├── index.html      - Dashboard
├── style.css       - Styles
└── script.js       - Frontend logic
```

## Future Roadmap
- AI-powered insights
- Category auto-detection
- Spending anomaly detection
- Multi-user authentication
- CSV export
