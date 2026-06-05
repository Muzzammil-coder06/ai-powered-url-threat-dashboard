# 🚀 Complete Setup Guide for Beginners

## Step 1: Prerequisites

### Install Node.js
1. Go to https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer and follow the prompts
4. Verify installation: Open terminal and run `node --version`

### Install VS Code Extensions
1. Open VS Code
2. Press `Ctrl+Shift+X` to open Extensions
3. Install these extensions (search by name):
   - **ESLint** - Code linting
   - **Prettier** - Code formatting
   - **Tailwind CSS IntelliSense** - Tailwind autocomplete
   - **ES7+ React snippets** - React code snippets
   - **Thunder Client** - API testing
   - **Error Lens** - Inline error display
   - **dotenv** - Environment file support

---

## Step 2: Get API Keys

You'll need to sign up for these free services:

### 1. VirusTotal (Required)
- Go to: https://www.virustotal.com/gui/join-us
- Sign up for a free account
- Go to your profile → API Key
- Copy your API key

### 2. URLScan.io (Required)
- Go to: https://urlscan.io/user/signup
- Sign up for a free account
- Go to Settings → API
- Copy your API key

### 3. AbuseIPDB (Required)
- Go to: https://www.abuseipdb.com/register
- Sign up for a free account
- Go to Account → API
- Create and copy your API key

### 4. PicPurify (Optional)
- Go to: https://www.picpurify.com/signup.html
- Sign up for a free account
- Copy your API key from dashboard

### 5. Google Gemini AI (Required)
- Go to: https://makersuite.google.com/app/apikey
- Sign in with Google account
- Click "Create API Key"
- Copy your API key

---

## Step 3: Project Setup

### Backend Setup

1. Open terminal in VS Code (`Ctrl+``)

2. Navigate to backend folder:
```bash
cd backend
```

3. Install dependencies:
```bash
npm install
```

4. Create environment file:
```bash
# Create a file named .env in the backend folder
```

5. Add your API keys to `backend/.env`:
```env
PORT=5000
VIRUSTOTAL_API_KEY=your_key_here
URLSCAN_API_KEY=your_key_here
ABUSEIPDB_API_KEY=your_key_here
PICPURIFY_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
```

### Frontend Setup

1. Open a new terminal

2. Navigate to frontend folder:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

---

## Step 4: Running the Application

### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
You should see: "Server running on http://localhost:5000"

### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```
Browser will open automatically at http://localhost:3000

---

## Step 5: Using the Dashboard

1. Enter a URL in the input field (e.g., `https://example.com`)
2. Click "Analyze"
3. Wait for the scan to complete (may take 30-60 seconds)
4. View the comprehensive threat report

---

## 📁 Project Structure Explained

```
Malware-Scanner/
├── backend/                    # Server-side code
│   ├── src/
│   │   ├── controllers/        # Handle HTTP requests
│   │   ├── services/           # API integrations
│   │   │   ├── virusTotal.ts   # VirusTotal API
│   │   │   ├── urlScan.ts      # URLScan.io API
│   │   │   ├── abuseIPDB.ts    # AbuseIPDB API
│   │   │   ├── picPurify.ts    # PicPurify API
│   │   │   ├── geminiAI.ts     # Gemini AI API
│   │   │   └── staticAnalysis.ts # DNS/SSL analysis
│   │   ├── routes/             # API routes
│   │   ├── types/              # TypeScript types
│   │   └── index.ts            # Entry point
│   └── package.json
│
├── frontend/                   # Client-side code
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── URLInput.tsx    # URL input form
│   │   │   ├── RiskGauge.tsx   # Risk score visualization
│   │   │   ├── ThreatCard.tsx  # Base card component
│   │   │   ├── VirusTotalCard.tsx
│   │   │   ├── URLScanCard.tsx
│   │   │   ├── AbuseIPDBCard.tsx
│   │   │   ├── GeminiCard.tsx
│   │   │   └── ...
│   │   ├── services/           # API calls
│   │   ├── types/              # TypeScript types
│   │   └── App.tsx             # Main component
│   └── package.json
│
└── .vscode/                    # VS Code settings
```

---

## 🔧 Troubleshooting

### "Cannot find module" error
```bash
npm install  # Run in the folder with the error
```

### "API key invalid" error
- Double-check your API keys in `.env`
- Make sure there are no extra spaces
- Restart the backend server

### Frontend not connecting to backend
- Make sure backend is running on port 5000
- Check browser console for errors
- Verify CORS settings

### Scan taking too long
- URLScan.io can take up to 60 seconds
- Some APIs have rate limits
- Check backend console for errors

---

## 📚 Learning Resources

### React
- Official Tutorial: https://react.dev/learn
- React TypeScript Cheatsheet: https://react-typescript-cheatsheet.netlify.app/

### Node.js/Express
- Express.js Guide: https://expressjs.com/en/guide/routing.html
- Node.js Docs: https://nodejs.org/en/docs/

### Tailwind CSS
- Documentation: https://tailwindcss.com/docs
- Playground: https://play.tailwindcss.com/

### TypeScript
- Handbook: https://www.typescriptlang.org/docs/handbook/

---


