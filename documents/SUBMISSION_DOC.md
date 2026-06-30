# Community Hero - Hackathon Submission Document

## Problem Statement: Community Hero - Hyperlocal Problem Solver
Cities and local communities often struggle with neglected infrastructure—potholes, broken streetlights, illegal dumping, and damaged public utilities. Citizens notice these problems daily but find the reporting process bureaucratic, confusing, or completely opaque. As a result, critical issues go unreported, and municipal authorities lack the real-time data needed to prioritize repairs.

## Solution Overview
**Community Hero** is an AI-powered, gamified civic tech platform that empowers citizens to effortlessly report and track local infrastructure issues. By leveraging AI, the friction of writing detailed reports is completely eliminated. Users simply snap a photo of the problem, and our integrated Gemini 1.5 Flash AI automatically analyzes the image, categorizes the issue, gauges its severity, and drafts a comprehensive description.

To ensure data integrity and prevent spam, Community Hero introduces a decentralized verification system. Other locals can view reported issues on a live map or feed and upvote/verify them. The entire experience is wrapped in a highly engaging, playful "Neo-Brutalism" design and a robust gamification engine. Users earn points for reporting issues, verifying others' reports, and leveling up their civic status on a global leaderboard, turning civic duty into a rewarding community experience.

## Key Features
* **AI-Powered Reporting:** Upload a single photo, and Gemini AI instantly extracts the category, severity, and description of the issue.
* **Interactive Issue Feed:** A highly visual, neo-brutalist feed of local problems.
* **Community Verification System:** Users can verify issues reported by others to prevent spam and build consensus.
* **Civic Gamification Engine:** Users earn points (PTS) for participating. The platform features an automated leveling system and a public leaderboard.
* **Stunning Neo-Brutalism UI:** A fully responsive, high-contrast, playful user interface featuring hard shadows, saturated colors, and animated geometric shapes.

## Technologies Used
* **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Zustand, React Router, React Leaflet
* **Backend:** Python, FastAPI, Uvicorn
* **Database & Storage:** Supabase (PostgreSQL, Row Level Security, Triggers), Supabase Storage
* **AI Model:** Google Gemini 1.5 Flash (via `google-generativeai` SDK)
* **Hosting / Deployment:** Render (Web Service for backend, Static Site for frontend)

## Google Technologies Highlight
* **Gemini 1.5 Flash:** Used as the core analytical engine to process user-uploaded images and generate structured JSON intelligence (category, title, description, severity, and confidence score) instantly.
* *(Note to judges: Cloud Run and Firebase Hosting were originally architected for this project, but due to hackathon billing constraints during deployment, the live instances were hosted on Render).*
