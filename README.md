# 🛡️ AI-Powered URL Threat Intelligence Dashboard

A professional security dashboard that analyzes URLs using multiple threat intelligence APIs and AI.

## Features

- **Static Analysis**: DNS resolution, WHOIS data, SSL certificate analysis
- **Dynamic Analysis**: Real-time URL scanning with VirusTotal, URLScan.io
- **AI Threat Assessment**: Gemini AI-powered content and behavior analysis
- **Image Analysis**: PicPurify integration for harmful content detection
- **IP Intelligence**: AbuseIPDB integration for IP reputation
- **Risk Scoring**: Comprehensive threat scoring combining all sources

## Tech Stack

### Frontend

- React 18 + TypeScript
- Tailwind CSS for styling
- Recharts for data visualization
- Axios for API calls

### Backend

- Node.js + Express + TypeScript
- Integration with: VirusTotal, URLScan.io, AbuseIPDB, PicPurify, Gemini AI

## VS Code Extensions (Required)

### Frontend Development

1. **ES7+ React/Redux/React-Native snippets** - React code snippets
2. **Tailwind CSS IntelliSense** - Tailwind autocomplete
3. **Prettier** - Code formatting
4. **ESLint** - Code linting
5. **Auto Rename Tag** - HTML/JSX tag renaming

### Backend Development

1. **REST Client** - API testing
2. **Thunder Client** - API testing GUI
3. **dotenv** - Environment variable support
4. **Error Lens** - Inline error display

### General

1. **GitLens** - Git integration
2. **Material Icon Theme** - File icons
3. **Path Intellisense** - Path autocomplete

## Setup Instructions

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment Variables

Create `backend/.env`:

```env
PORT=5000
VIRUSTOTAL_API_KEY=your_key_here
URLSCAN_API_KEY=your_key_here
ABUSEIPDB_API_KEY=your_key_here
PICPURIFY_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
```

### 3. Get API Keys

1. **VirusTotal**: https://www.virustotal.com/gui/join-us
2. **URLScan.io**: https://urlscan.io/user/signup
3. **AbuseIPDB**: https://www.abuseipdb.com/register
4. **PicPurify**: https://www.picpurify.com/signup.html
5. **Gemini AI**: https://makersuite.google.com/app/apikey

### 4. Run the Application

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

## Project Structure

```
Malware-Scanner/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # API integrations
│   │   ├── routes/         # Express routes
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Helper functions
│   │   └── index.ts        # Entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API calls
│   │   ├── types/          # TypeScript types
│   │   ├── hooks/          # Custom hooks
│   │   └── App.tsx
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## API Workflow

1. User submits URL
2. Backend performs parallel API calls
3. Results aggregated and scored
4. AI analysis generates final assessment
5. Dashboard displays comprehensive report

## License

MIT
