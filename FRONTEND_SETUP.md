# AI Resume Analyzer - Frontend Only Setup ✅

## Quick Start (No Backend Required!)

The frontend has been completely separated from the backend and now runs independently using **Local Storage**. No server setup needed!

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Setup & Run in 2 Steps

```bash
# Step 1: Navigate to frontend directory
cd frontend

# Step 2: Install dependencies and run
npm install
npm run dev
```

**That's it!** 🎉 

The app will start at `http://localhost:5173`

---

## Demo Credentials

### Job Seeker Account
- **Email:** seeker@example.com
- **Password:** password123

### Recruiter Account
- **Email:** recruiter@example.com
- **Password:** password123

---

## Features Available

### ✅ Job Seeker Features
- ✓ Register/Login with role-based account
- ✓ Browse all available jobs
- ✓ View job details and requirements
- ✓ Upload resumes (PDF format)
- ✓ Apply for jobs with resume selection
- ✓ Track all applications
- ✓ View application status (APPLIED, SHORTLISTED, REJECTED)
- ✓ View match scores with recruiters
- ✓ Resume analysis and improvement suggestions

### ✅ Recruiter Features
- ✓ Register/Login with company details
- ✓ Post new job openings
- ✓ View all posted jobs
- ✓ See job applicants and their match scores
- ✓ Shortlist or reject candidates
- ✓ Add feedback to applications
- ✓ Manage job status (OPEN/CLOSED)

### ✅ Resume Features
- ✓ Drag-and-drop resume upload
- ✓ PDF file validation
- ✓ Automatic skill extraction simulation
- ✓ Resume quality scoring
- ✓ AI improvement suggestions
- ✓ Resume management and deletion

---

## Data Storage

All data is stored in **Browser Local Storage**:
- User accounts & credentials
- Job postings
- Applications
- Resumes
- Interview records

### Reset Data
To reset all data to initial state, open browser console and run:
```javascript
localStorage.removeItem('aiResumeAnalyzerDB');
location.reload();
```

---

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx              # Authentication
│   │   ├── Register.jsx           # Account creation
│   │   ├── JobSeekerDashboard.jsx # Browse & apply for jobs
│   │   ├── RecruiterDashboard.jsx # Post jobs & manage applicants
│   │   ├── UploadResume.jsx       # Resume upload with drag-drop
│   │   └── ResumeChatbot.jsx      # Resume analysis
│   ├── components/
│   │   └── Navbar.jsx             # Navigation bar
│   ├── services/
│   │   ├── api.js                 # API layer (uses local storage)
│   │   ├── auth.js                # Authentication service
│   │   └── localStorageService.js # Local storage operations
│   ├── App.jsx                    # Main app component
│   └── index.css                  # Global styles
├── index.html
├── vite.config.js                 # Build config (no API proxy)
├── tailwind.config.js             # Tailwind CSS config
├── package.json
├── .env                           # Environment variables
└── README.md
```

---

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## How Data Works

### Local Storage Service (`localStorageService.js`)
Provides mock implementations of:
- **Authentication:** Login, Register, Profile management
- **Resumes:** Upload, List, Delete, Suggestions
- **Jobs:** Create, List, Get applicants
- **Applications:** Apply, Track, Update status
- **Interviews:** Start, Submit answers, Get results

### API Layer (`api.js`)
Wraps local storage service with same interface as backend API:
- `authAPI` - User authentication
- `resumeAPI` - Resume operations
- `jobAPI` - Job postings
- `applicationAPI` - Job applications
- `interviewAPI` - Technical interviews

---

## Testing Walkthrough

### 1. Test Job Seeker Flow
1. Go to http://localhost:5173
2. Click "Create Account" → Select "Job Seeker"
3. Register with email: seeker@example.com / password123
4. Login (or use demo account)
5. Browse available jobs
6. Click a job to see details
7. Upload a resume (PDF)
8. Apply for a job
9. View your applications

### 2. Test Recruiter Flow
1. Register as "Recruiter" with company details
2. Login with recruiter@example.com / password123
3. Click "Post New Job"
4. Fill job details and submit
5. View posted jobs
6. Click a job to see applicants
7. Update applicant status (Shortlist/Reject)

### 3. Test Resume Upload
1. Navigate to "Upload Resume" 
2. Drag & drop a PDF file (or click to browse)
3. See file validation
4. Get quality score and suggestions
5. Use in job applications

---

## Important Notes

### 🔒 Security
- **Demo Only:** This uses plain text passwords for demo purposes
- **NOT for Production:** Real app needs proper encryption and backend
- **Local Storage Limits:** Browser storage has size limits (~5-10MB per domain)

### 📱 Browser Compatibility
- Works on all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Local Storage must be enabled

### 🎯 Next Steps When Backend is Ready
1. Update `frontend/src/services/api.js` to use real API calls
2. Replace `localStorageService.js` references with actual axios calls
3. Remove local storage initialization
4. Update authentication to use backend tokens
5. Test API endpoints with backend server

---

## Troubleshooting

### "Page is blank" or "Error loading"
- Check browser console for errors (F12)
- Clear local storage: `localStorage.clear()`
- Hard refresh: Ctrl+Shift+R

### "Can't upload resume"
- File must be PDF format
- Check file size (should be < 10MB)
- See browser console for specific error

### "Login fails"
- Use demo credentials exactly as shown
- Check spelling of email
- Clear browser cookies and local storage

### Port 5173 already in use
```bash
npm run dev -- --port 5174
```

---

## Environment Variables

File: `.env`

```
VITE_API_URL=LOCAL_STORAGE_MODE    # Uses local storage instead of API
VITE_MODE=FRONTEND_ONLY             # Frontend-only mode
```

---

## Contact & Support

For issues or questions about frontend implementation, check:
- Browser Developer Console (F12)
- Application → Local Storage (see stored data)
- Network tab (should show no API calls)

---

**Happy Coding! 🚀**
