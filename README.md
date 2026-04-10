# TR Capital

> Venture Capital for Builders of Tomorrow

TR Capital is the official digital presence of a venture capital firm — a content-rich marketing and lead-generation website backed by a lightweight API that stores pitch submissions.

---

## Project Overview

| Area | Details |
|---|---|
| **Type** | Fintech / VC Marketing Website |
| **Frontend** | React 19 + Vite 7 + Tailwind CSS 4 + Framer Motion |
| **Backend** | Node.js / Express 5 (ES Modules) |
| **Database** | MongoDB Atlas (single `contacts` collection) |
| **Deployment** | Vercel (frontend) + Railway (backend) |

### Features
- Homepage with hero, value props, insights preview, CTA
- Partnerships / Investment Philosophy page
- Portfolio grid with sector filtering + individual company articles
- Insights blog with 6 research articles
- 3-step pitch submission form (saves to MongoDB)
- Privacy Policy + Terms of Service
- Mobile-first responsive design
- Framer Motion animations throughout

---

## Project Structure

```
trcapital/
├── backend/
│   ├── models/
│   │   └── Contact.js      # Mongoose schema for pitch submissions
│   ├── server.js           # Express API server
│   ├── package.json
│   ├── .env.example        # Copy to .env and fill in values
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/     # Header, Footer, ScrollToTop, UI primitives
    │   ├── data/           # portfolioData.jsx + insightsData.jsx
    │   ├── layout/         # Layout.jsx (Header + Outlet + Footer)
    │   ├── lib/            # cn() utility
    │   ├── pages/          # All 9 page components
    │   ├── App.jsx         # React Router routes
    │   ├── main.jsx        # React DOM root
    │   └── index.css       # Tailwind v4 @theme tokens + custom utilities
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── .env.example        # Copy to .env and fill in VITE_API_URL
```

---

## Local Development Setup

### Prerequisites
- Node.js v20+
- npm v10+
- MongoDB Atlas account (free tier works)

### 1. Clone / Download the Project

```bash
cd trcapital
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Edit `backend/.env`:
```
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.XXXXX.mongodb.net/?retryWrites=true&w=majority
PORT=5000
```

**MongoDB Atlas Setup:**
1. Go to mongodb.com → Create a free M0 cluster
2. Database Access → Create a user with a strong password
3. Network Access → Add `0.0.0.0/0` (all IPs) for development
4. Connect → "Connect your application" → Copy the connection string

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Edit `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

### 4. Run Locally

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# → TR Capital API running on port 5000
# → MongoDB connected successfully
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# → http://localhost:5173
```

Open http://localhost:5173 to view the site.

---

## Routes

| Path | Page |
|---|---|
| `/` | Homepage |
| `/partnerships` | Investment Philosophy |
| `/portfolio` | Portfolio Grid |
| `/portfolio/:slug` | Company Deep-Dive Article |
| `/insights` | Research Blog |
| `/insights/:slug` | Full Article |
| `/contact-us` | 3-Step Pitch Form |
| `/privacy-policy` | Privacy Policy |
| `/terms-of-service` | Terms of Service |

---

## API Endpoints

### `GET /`
Health check.
```
Response: 200 "TR Capital API is running"
```

### `POST /api/contact`
Submit a startup pitch.
```json
// Request body
{
  "fullName": "Priya Sharma",
  "email": "priya@startup.com",
  "linkedin": "https://linkedin.com/in/priyasharma",
  "companyName": "StartupXYZ",
  "sector": "Fintech",
  "problemGap": "Description of the problem...",
  "solution": "Description of the solution...",
  "deckLink": "https://drive.google.com/file/d/..."
}

// Success: 201
{ "message": "Contact saved successfully" }

// Error: 500
{ "error": "Validation error message" }
```

---

## Production Deployment

### Frontend → Vercel

1. Push to GitHub
2. Import project in Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL = https://your-backend.railway.app`
6. Deploy

### Backend → Railway

1. Connect GitHub repo to Railway
2. Set root directory to `/backend`
3. Add environment variables: `MONGO_URI`, `PORT`
4. Deploy → Railway provides a public URL

### Update Frontend

In Vercel dashboard → Environment Variables → Update `VITE_API_URL` to Railway URL → Redeploy.

### Custom Domain (Optional)

Add `trcapital.in` in Vercel → Settings → Domains. Configure DNS CNAME to Vercel.

---

## Post-Deployment Checklist

- [ ] Homepage loads without errors
- [ ] All 9 routes navigate correctly
- [ ] Portfolio filter buttons work
- [ ] Individual portfolio/insight pages load by slug
- [ ] Contact form submits successfully
- [ ] Form validation shows errors for empty/invalid fields
- [ ] Mobile menu opens/closes
- [ ] Header glass effect activates on scroll
- [ ] All images load
- [ ] HTTPS certificate active

---

## Tech Stack Details

| Technology | Version | Role |
|---|---|---|
| React | 19.2.0 | UI framework |
| Vite | 7.2.4 | Build tool |
| React Router DOM | 7.12.0 | Client-side routing |
| Tailwind CSS | 4.1.18 | Styling |
| Framer Motion | 12.26.2 | Animations |
| Lucide React | 0.562.0 | Icons |
| Express | 5.2.1 | HTTP server |
| Mongoose | 9.1.3 | MongoDB ODM |
| dotenv | 17.2.3 | Environment variables |
| cors | 2.8.5 | CORS middleware |

---

## Brand

- **Name:** TR Capital
- **Email:** info@trcapital.in
- **Domain:** trcapital.in
- **Colors:** Gold `#D4AF37`, Teal `#0D9488`, Deep Navy `#0A0F1E`
