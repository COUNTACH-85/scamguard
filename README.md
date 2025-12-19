# ScamGuard - AI-Powered Job Scam Detector

**Innerve X Hackathon - Cybersecurity Track Submission**

ScamGuard is a robust, full-stack prototype designed to protect students from fake internships, job scams, and fraudulent recruitment schemes. It uses Google's Gemini 2.5 Flash AI model with Search Grounding to verify company existence and analyze text patterns in real-time.

## 🚀 Key Features

1.  **AI Forensic Analysis:** Uses NLP to detect urgency, grammar issues, and payment requests.
2.  **Live Grounding:** Cross-references company names with Google Search to detect impersonation.
3.  **Risk Gauge:** Visual 0-100 risk score.
4.  **Admin Dashboard:** Tracks trending scams and statistics.
5.  **Ethical Design:** Privacy-focused and explainable AI verdicts.
6.  **MongoDB Backend:** Persistent storage with Vercel serverless functions.

## 🛠 Tech Stack

- **Frontend:** React 19, Tailwind CSS, Recharts
- **Backend:** Vercel Serverless Functions (Node.js)
- **Database:** MongoDB Atlas
- **AI Engine:** Google Gemini 2.5 Flash + Google Search Tool
- **Language:** TypeScript

  ```

  ```

## 📸 Demo Flow

1.  Open the app.
2.  Login with demo admin: `admin@scamguard.io` / `password123`
3.  Click "Load Scam Sample" to fill the text area with a fake data entry job.
4.  Click "Analyze".
5.  Watch the AI flag the "registration fee" and "gmail domain".
6.  Switch to "Admin Dashboard" to see the report logged.

## 📁 Project Structure

```
scamguard/
├── api/                    # Vercel Serverless Functions
│   ├── auth/
│   │   ├── login.ts       # POST /api/auth/login
│   │   ├── register.ts    # POST /api/auth/register
│   │   └── verify.ts      # GET /api/auth/verify
│   ├── scans/
│   │   ├── index.ts       # GET/POST/DELETE /api/scans
│   │   └── stats.ts       # GET /api/scans/stats
│   ├── lib/
│   │   ├── mongodb.ts     # MongoDB connection utility
│   │   └── auth.ts        # Password hashing utilities
│   ├── health.ts          # GET /api/health
│   └── seed.ts            # POST /api/seed
├── components/             # React components
├── services/              # Frontend services
├── vercel.json            # Vercel configuration
└── package.json
```

## ⚖️ Ethical Considerations

We prioritize "Explainable AI". We don't just say "SCAM"; we explain _why_ (e.g., "Legitimate companies never ask for registration fees"). This educates the user rather than just blocking content.
