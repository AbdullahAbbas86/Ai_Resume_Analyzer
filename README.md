# AI Resume Analyzer Platform

A full-stack MERN application that helps job seekers analyze their resumes and connect with relevant jobs, while providing recruiters with AI-powered candidate screening.

## Features

### Phase 1: Core Features ✅
- **Resume Upload & Parsing**: Job seekers upload resumes, system extracts skills, education, and experience
- **Resume Scoring**: AI-based resume quality scoring (0-100)
- **Job Recommendations**: Smart job matching based on resume skills
- **Job Postings**: Recruiters can post job openings with required skills and deadlines
- **Application Management**: Job seekers apply for jobs, recruiters see applicants

### Phase 2: Advanced Features 🚀
- **AI Interviews**: Automated technical interviews based on job requirements
- **Answer Evaluation**: AI evaluates candidate responses in real-time
- **Candidate Shortlisting**: Only candidates with 80%+ interview scores are shortlisted
- **Intelligent Filtering**: Recruiters only see qualified candidates
- **Feedback System**: Rejected candidates receive detailed feedback

## Tech Stack

### Backend
- **Node.js** + **Express** - REST API
- **MongoDB** + **Mongoose** - Database
- **JWT** - Authentication
- **Multer** - File uploads
- **OpenAI API** - AI resume analysis & interview generation
- **pdf-parse** - PDF parsing

### Frontend
- **React** - UI library
- **Vite** - Build tool (Fast!)
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Styling

## Quick Start

### Backend Setup
```bash
cd backend
npm install
copy .env.example .env
# Edit .env with your settings
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` for the frontend and `http://localhost:5000` for the backend.

## Project Structure
```
AiResumeAnalyzer/
├── backend/
│   ├── models/          # Database schemas
│   ├── controllers/     # Route logic
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic
│   ├── middleware/      # Auth, errors
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── services/    # API calls
│   │   └── styles/      # CSS
│   ├── vite.config.js
│   └── package.json
└── README.md
```

See QUICK_START.md for detailed setup instructions.
