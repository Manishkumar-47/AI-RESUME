## AI Career Advisor - Setup Guide

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm

### Quick Start

#### 1. Start MongoDB (if local)
```
mongod
```

#### 2. Start Backend (Terminal 1)
```bash
cd server
npm run dev
```
Server runs at: http://localhost:5000

#### 3. Start Frontend (Terminal 2)
```bash
cd client
npm start
```
App runs at: http://localhost:3000

### Environment Variables (server/.env)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `PORT` - Server port (default: 5000)

### API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get my profile |
| PUT | /api/auth/profile | Update profile |
| POST | /api/resume/analyze | Analyze resume |
| GET | /api/resume/latest | Get last analysis |
| GET | /api/jobs | All jobs |
| POST | /api/jobs/recommend | AI job recommendations |
| POST | /api/jobs/skill-gap | Skill gap analysis |
| POST | /api/jobs/save/:id | Save/unsave job |
| GET | /api/jobs/saved | Get saved jobs |

### Using MongoDB Atlas (Cloud)
Replace MONGO_URI in server/.env with your Atlas connection string.
