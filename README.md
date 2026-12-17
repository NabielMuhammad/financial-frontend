# InvestMentor — Frontend Web Application

Modern React SPA for **InvestMentor**, an AI-powered Indonesian stock analytics and investment mentor platform featuring a high-contrast monochromatic UI, real-time WebSocket prediction updates, interactive charts, financial news feeds, and an integrated Gemini AI chat assistant.

- **Backend Repository:** [NabielMuhammad/financial-Backend](https://github.com/NabielMuhammad/financial-Backend)

---

## Tech Stack

- **Framework:** React 18 (SPA)
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide React
- **Data Visualization:** Recharts
- **Real-Time Communication:** Socket.IO Client
- **Networking & Auth:** Fetch wrapper with timeout handling (`src/services/api.js`), JWT session management (`src/utils/security.js`)

---

## Key Modules

- `Hero.js` — Full-bleed dark video stage with interactive play/pause control.
- `PredictionSection.js` & `StockChart.js` — On-demand LSTM stock price projections with trend signals (`BULLISH` / `BEARISH` / `SIDEWAYS`) and confidence visualization.
- `RealTimeStocks.js` — Live WebSocket (`Socket.IO`) prediction stream with rate-limit cooldown indicators.
- `ChatbotSection.js` — Multi-turn AI investment mentor widget powered by the backend Gemini key-pool endpoint.
- `NewsSection.js` — Cached real-time Indonesian stock market news feed (Google News RSS).
- `StockList.js` & `Dashboard.js` — Searchable/sortable IDX equity tracker and portfolio view.

---

## Setup & Installation

### Prerequisites
- Node.js 18+
- Running instance of [`financial-Backend`](https://github.com/NabielMuhammad/financial-Backend) on `http://localhost:5000`

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional)
Create a `.env` file in the root directory if you need to override the default backend URLs (`REACT_APP_API_URL`, `REACT_APP_WS_URL`).

### 3. Start Development Server
```bash
npm start
```
App runs at `http://localhost:3000`.

### 4. Production Build
```bash
npm run build
```
