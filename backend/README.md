# Luna1 Backend API

Backend API for Luna1 RoleSwitch OS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. API will run on: http://localhost:5000

## API Endpoints

- `GET /` - Health check
- `GET /api/teams` - Get all teams
- `GET /api/teams/:teamName` - Get team details
- `GET /api/questions` - Get all questions
- `POST /api/questions` - Ask new question
- `GET /api/experts` - Get all experts
- `POST /api/transition/generate` - Generate transition plan

## Tech Stack

- Node.js
- Express.js
- CORS enabled for frontend integration