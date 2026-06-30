# 🦸‍♂️ Community Hero

**Community Hero** is an AI-powered, gamified civic tech platform that empowers citizens to effortlessly report, track, and verify local infrastructure issues (like potholes, broken streetlights, or illegal dumping). 

By leveraging **Google Gemini 1.5 Flash**, the friction of writing detailed civic reports is completely eliminated. Users simply snap a photo, and the AI automatically analyzes the image, categorizes the problem, gauges its severity, and drafts a comprehensive description. The platform features a highly engaging "Neo-Brutalist" design and a robust gamification engine to make civic duty rewarding.

🌐 **Live Demo:** [https://community-hero-frontend-4bxt.onrender.com](https://community-hero-frontend-4bxt.onrender.com)

---

## ✨ Key Features

- **🤖 AI-Powered Reporting:** Upload a single photo, and Gemini AI instantly extracts the category, severity, and description of the issue.
- **🗺️ Interactive Issue Feed:** A highly visual, neo-brutalist feed of local problems.
- **✅ Community Verification System:** Users can verify issues reported by others to prevent spam and build consensus before municipal authorities are notified.
- **🏆 Civic Gamification Engine:** Users earn points (PTS) for participating. The platform features an automated leveling system and a public leaderboard.
- **🎨 Stunning Neo-Brutalism UI:** A fully responsive, high-contrast, playful user interface featuring hard shadows, saturated colors, and animated geometric shapes.

---

## 🛠️ Technologies Used

### Frontend
- **React 19** + **TypeScript** (built with Vite)
- **Tailwind CSS** (Custom Neo-Brutalist design system)
- **Zustand** (Global state management)
- **React Router** (Navigation)
- **React Leaflet** (Maps)

### Backend
- **Python** + **FastAPI** + **Uvicorn**
- **Supabase** (PostgreSQL, Row Level Security, Triggers)
- **Supabase Storage** (Public image buckets)
- **Google Gemini 1.5 Flash** (via `google-generativeai` SDK)

### Hosting
- **Frontend & Backend:** Render
- **Database:** Supabase

---

## 🚀 Running Locally

If you'd like to run Community Hero on your local machine, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/community-hero.git
cd community-hero
```

### 2. Set up the Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
pip install -r requirements.txt
```
Create a `.env` file in the `backend` folder:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
GEMINI_API_KEY=your_gemini_api_key
```
Start the backend server:
```bash
uvicorn app.main:app --reload
```

### 3. Set up the Frontend
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend` folder:
```env
VITE_API_URL=http://localhost:8000
```
Start the frontend dev server:
```bash
npm run dev
```

### 4. View the App
Open your browser and navigate to `http://localhost:5173`.

---

## 🤝 Hackathon Submission
This project was built for the **BlockseBlock** Hackathon. 
**Google Technologies Used:** Gemini 1.5 Flash.