# 🚀 AI-Powered RFP Management System
Create • Send • Parse • Compare — Powered by AI

A modern full-stack web application designed to automate procurement workflows end-to-end.
This system converts natural language into structured RFPs, emails vendors, parses messy vendor replies using AI, and performs intelligent comparison + recommendations.

### 🌟 Key Features
🧠 AI-Enhanced Automation

Convert natural-language requirements → structured RFP

Parse messy vendor proposal emails

AI-powered scoring, summaries, and vendor recommendation

📩 Smart Emailing

Send RFP emails directly to vendors

Receive replies via webhook or IMAP simulator

Automatically attach parsed proposals to corresponding RFPs

📊 Proposal Comparison

Price score, terms score, delivery score, completeness score

Weighted scoring engine

AI explanation for final vendor recommendation

🧱 Clean Architecture

Fully modular backend

Reusable frontend components

Clear separation: API, AI services, scoring engine, middleware

### 📁 Project Folder Structure
```
ai-rfp-management/
│
├── README.md
├── .gitignore
├── .env.example
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── src/
│   │   ├── config/            # DB + Email config
│   │   ├── models/            # RFP, Vendor, Proposal
│   │   ├── routes/            # API endpoints
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # AI, email, scoring, utils
│   │   ├── middleware/        # Error handling + validation
│   │   └── tests/
│   └── scripts/
│       └── seedVendors.js
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── public/
│   ├── src/
│   │   ├── components/        # UI components
│   │   ├── pages/             # Dashboard + views
│   │   ├── hooks/             # Reusable hooks
│   │   ├── services/          # API calls
│   │   ├── utils/             # Formatting utils
│   │   └── styles/            # Global CSS


```


## ⚙️ Tech Stack
### 🖥 Frontend

React + Vite

TailwindCSS

Axios

Reusable components (RFP, Vendor, Email)

🛠 Backend

Node.js + Express

MongoDB + Mongoose

Nodemailer (SMTP)

IMAP/Webhook email receiver

Jest testing

🤖 AI Integration

OpenAI (GPT models)

Custom fallback NLP parser

Deterministic scoring engine

### 🚀 Getting Started
🔧 Backend Setup
```
cd backend
npm install
```

# seed vendors
```
npm run seed
```
# start backend
```
npm run dev
```

✔ Runs at: http://localhost:4000/api

🎨 Frontend Setup
cd frontend
```
npm install
npm run dev
```

✔ Runs at: http://localhost:5173

🔑 Environment Variables
```
Backend .env
PORT=4000
MONGO_URI=mongodb://localhost:27017/rfpdb
FRONTEND_ORIGIN=http://localhost:5173

# Email
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=587
SMTP_USER=xxxx
SMTP_PASS=xxxx
SMTP_FROM=rfp-system@example.com

# AI (optional)
OPENAI_API_KEY=your_key_here

```
