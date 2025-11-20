# Luna Deployment Guide

## Quick Deploy to Gerrit/Git

### 1. Push to Remote Repository
```bash
# Add your Gerrit/Git remote repository
git remote add origin <your-gerrit-repo-url>

# Push to main branch
git push -u origin main
```

### 2. For Gerrit Code Review
```bash
# Push for review
git push origin HEAD:refs/for/main

# Or push directly to main (if allowed)
git push origin main
```

### 3. Local Development Setup
```bash
# Backend
cd backend
npm install
npm start

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### 4. Production Deployment

#### Option A: Docker (Recommended)
```bash
# Create Dockerfile for backend
# Create Dockerfile for frontend
# Use docker-compose for full stack
```

#### Option B: Traditional Server
```bash
# Backend
cd backend && npm install && npm start

# Frontend
cd frontend && npm install && npm run build && npm start
```

### 5. Environment Variables
- Copy `backend/.env.example` to `backend/.env`
- Update with your database and API configurations

### 6. Gerrit Workflow
1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit
3. Push for review: `git push origin HEAD:refs/for/main`
4. Address review comments
5. Merge when approved

## Project Structure
- `frontend/` - Next.js 14 React application
- `backend/` - Node.js Express API server
- `README.md` - Project overview
- `DEPLOYMENT.md` - This deployment guide

## Tech Stack
- Frontend: Next.js 14, TypeScript, Tailwind CSS
- Backend: Node.js, Express, MongoDB (optional)
- Deployment: Git/Gerrit, Docker (optional)