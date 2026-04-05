# AI Resume Analyzer - QUICK START

## Setup Instructions for Windows

### 1. Backend Setup

```bash
cd backend
npm install
copy .env.example .env
```

Edit `.env` and update with your settings:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-resume-analyzer
JWT_SECRET=your_secret_key_123
OPENAI_API_KEY=your_openai_api_key
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Start MongoDB:
```bash
mongod
```

Start backend server (in a new terminal):
```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`

### 3. Test the Application

Visit `http://localhost:5173` in your browser

**Test Accounts:**
- **Job Seeker**: Email: seeker@test.com | Password: test123
- **Recruiter**: Email: recruiter@test.com | Password: test123

## Project Files Structure

```
AiResumeAnalyzer/
├── backend/
│   ├── models/          # Database schemas
│   ├── controllers/     # Route logic
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic
│   ├── middleware/      # Auth & errors
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # UI components
│   │   ├── services/    # API calls
│   │   ├── styles/      # CSS files
│   │   └── App.jsx      # Main app
│   ├── vite.config.js   # Vite config
│   └── package.json
└── README.md
```

## Troubleshooting

### Port Already in Use

Kill the process on port 5000:
```bash
npx kill-port 5000
```

### MongoDB Connection Error

Ensure MongoDB is installed and running:
```bash
mongod
```

Check MONGODB_URI in `.env`

### Dependencies Won't Install

Delete `node_modules` and `package-lock.json`, then reinstall:
```bash
rm -r node_modules package-lock.json
npm install
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Configure MongoDB and OpenAI API
3. ✅ Run both servers
4. ✅ Test with sample accounts
5. Create more detailed features
6. Deploy to production

For detailed documentation, see README.md
