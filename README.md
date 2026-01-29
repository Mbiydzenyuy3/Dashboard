# Apps Monitor (KithLive)

A real-time application monitoring and analytics dashboard with AI-powered insights. Monitor multiple web applications, track user behavior, analyze dropout points, and get intelligent recommendations to improve your application's performance and user experience.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [System Architecture](#system-architecture)
- [Product Engineering Decisions](#product-engineering-decisions)
- [Contributing](#contributing)
- [API Reference](#api-reference)

---

## Features

### 🔍 Real-Time Analytics

- **Live Traffic Monitoring**: Track page views, clicks, and user sessions in real-time
- **Session Management**: Monitor session starts, ends, and duration
- **Event Tracking**: Capture authentication, form submissions, and custom events

### 📊 Comprehensive Metrics

- **User Metrics**: Daily, monthly, and yearly active users
- **Traffic Analysis**: Hourly traffic history with visual charts
- **Bounce Rate Tracking**: Understand user exit patterns
- **Dropout Analysis**: Identify pages where users abandon your app

### 🤖 AI-Powered Insights

- **Kith Intelligence**: AI companion that analyzes your telemetry data
- **Design Recommendations**: UX/UI suggestions based on user behavior
- **Performance Analysis**: Core Web Vitals tracking (LCP, FID, CLS)
- **Retention Strategies**: Data-driven suggestions to improve user retention

### 🔧 Developer Experience

- **SDK Wizard**: Easy-to-use installation snippets for multiple platforms
- **Multiple Integration Options**: HTML script, NPM package, React hooks
- **Backend API**: Express.js server with comprehensive REST endpoints
- **TypeScript Support**: Full TypeScript definitions for type safety

### 🎨 Modern UI/UX

- **Dark/Light/System Theme**: Seamless theme switching
- **Responsive Design**: Optimized for all screen sizes
- **Interactive Charts**: Built with Recharts for data visualization
- **Smooth Animations**: Fluid transitions and micro-interactions

---

## Tech Stack

### Frontend

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Composable charting library
- **Lucide React** - Beautiful icons

### Backend

- **Express.js** - Node.js web framework
- **TypeScript** - Backend type safety
- **tsx** - Fast TypeScript execution

### AI/ML

- **Google Gemini API** - AI-powered analytics insights

### SDK

- **Vanilla JavaScript** - Zero-dependency browser SDK

---

## Project Structure

```
kith-contact-insights/
├── App.tsx                    # Main application component
├── index.tsx                  # Application entry point
├── index.html                 # HTML template
├── package.json               # Frontend dependencies
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
├── .env.local                 # Environment variables
│
├── components/
│   ├── StatsCard.tsx         # Analytics stat cards
│   ├── TrackingWizard.tsx    # SDK installation wizard
│   ├── DashboardChat.tsx     # AI chat interface
│   ├── FloatingChat.tsx      # Floating AI assistant
│   ├── DropoutList.tsx       # Dropout analytics list
│   └── Dashboard.tsx         # Main dashboard component
│
├── services/
│   ├── analyticsService.ts   # Analytics API client
│   └── geminiService.ts      # Gemini AI integration
│
├── constants.tsx             # Mock data and constants
├── types.ts                  # TypeScript type definitions
│
├── sdk/
│   └── kith-analytics-sdk.js # Browser tracking SDK
│
└── server/
    ├── package.json          # Server dependencies
    ├── tsconfig.json         # Server TypeScript config
    └── src/
        └── index.ts          # Express server with API endpoints
```

---

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Google Gemini API Key** (for AI features)

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/kith-contact-insights.git
cd kith-contact-insights
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Server Dependencies

```bash
cd server
npm install
cd ..
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Google Gemini API Key (required for AI features)
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Backend API URL
VITE_API_URL=http://localhost:3001/api/v1
```

### 5. Get Your Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new API key
3. Add it to your `.env.local` file

---

## Running the Application

### Start the Backend Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:3001`

### Start the Frontend (in a new terminal)

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

---

## System Architecture

### Frontend Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Application                        │
├─────────────────────────────────────────────────────────────┤
│  Components          │  Services          │  State          │
│  ─────────────────────────────────────────────────────────  │
│  • App.tsx           │  • analytics       │  • useState     │
│  • StatsCard         │  • geminiService   │  • useEffect    │
│  • TrackingWizard    │                    │  • useCallback  │
│  • DashboardChat     │                    │  • Context      │
│  • FloatingChat      │                    │                 │
└─────────────────────────────────────────────────────────────┘
         │
         │ REST API
         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend API (Express)                    │
├─────────────────────────────────────────────────────────────┤
│  Endpoints                  │  Storage                     │
│  ─────────────────────────────────────────────────────────  │
│  POST /track/init           │  • In-memory storage         │
│  POST /track/event          │  • Project registry          │
│  POST /track/session/start  │  • Event queue               │
│  POST /track/session/end    │  • Session management        │
│  GET /analytics/:id/summary │                             │
│  GET /analytics/:id/events  │                             │
└─────────────────────────────────────────────────────────────┘
         │
         │ Browser SDK
         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Client Applications                        │
│  (Web apps using the Kith Analytics SDK)                   │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **Collection**: Browser SDK captures user interactions (page views, clicks, sessions)
2. **Transmission**: Events are batched and sent to the backend API
3. **Processing**: Server processes and stores events in memory
4. **Analysis**: Frontend fetches analytics data and displays metrics
5. **Insights**: Gemini AI analyzes data for recommendations

### SDK Integration Flow

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Website    │───▶│   Kith SDK   │───▶│  Backend API │
│   (Client)   │    │  (Browser)   │    │   (Server)   │
└──────────────┘    └──────────────┘    └──────────────┘
      │                    │                    │
      │ init(trackingId)   │                    │
      │ track(event)       │ POST /track/event  │
      │ trackPageView()    │                    │
```

---

## Product Engineering Decisions

### Why This Architecture?

#### 1. Client-Side SDK First

**Decision**: Build a lightweight, zero-dependency browser SDK

- **Reason**: Ensures minimal performance impact on client applications
- **Trade-off**: SDK runs in browser, limiting server-side processing
- **Mitigation**: Batch processing and sendBeacon for reliability

#### 2. In-Memory Storage (Backend)

**Decision**: Use in-memory storage instead of a database

- **Reason**: Simplicity for development and demo purposes
- **Trade-off**: Data loss on server restart
- **Production**: Would use PostgreSQL or MongoDB

#### 3. React 19 + TypeScript

**Decision**: Use latest React with TypeScript

- **Reason**: Modern development experience with type safety
- **Trade-off**: Slightly steeper learning curve
- **Benefit**: Better IDE support and catch errors at compile time

#### 4. Gemini AI Integration

**Decision**: Use Google Gemini for AI-powered insights

- **Reason**: State-of-the-art language model with good performance
- **Trade-off**: External API dependency
- **Benefit**: Rich, contextual recommendations

#### 5. Tailwind CSS

**Decision**: Use Tailwind for styling

- **Reason**: Rapid UI development with consistent design system
- **Trade-off**: Large CSS bundle if not purged
- **Mitigation**: Vite handles tree-shaking

### Performance Optimizations

- **Event Batching**: SDK batches events (10 events or 5 seconds)
- **Virtual DOM**: React's efficient rendering
- **Lazy Loading**: Components loaded on demand
- **Code Splitting**: Vite handles automatic chunking

### Scalability Considerations

- **Session Timeout**: 30-minute session expiration
- **Batch Processing**: Reduces HTTP requests
- **CORS Enabled**: Supports cross-origin requests
- **REST API**: Easy to add caching layers (Redis)

---

## Contributing

We welcome contributions! Please follow these steps:

### 1. Fork the Repository

Click the "Fork" button on GitHub or run:

```bash
git fork https://github.com/Mbiydzenyuy3/Dashboard.git
git fork git@github.com:Mbiydzenyuy3/Dashboard.git
```

### 2. Clone Your Fork

```bash
git clone https://github.com/Mbiydzenyuy3/Dashboard.git
git clone git@github.com:Mbiydzenyuy3/Dashboard.git
cd kith-contact-insights
```

### 3. Create a Feature Branch

```bash
git checkout -b feature/amazing-new-feature
```

### 4. Make Your Changes

- Follow the existing code style
- Add tests for new functionality
- Update documentation as needed

### 5. Commit Your Changes

```bash
git add .
git commit -m "Add amazing new feature"
```

### 6. Push to GitHub

```bash
git push origin feature/amazing-new-feature
```

### 7. Create a Pull Request

1. Go to your fork on GitHub
2. Click "Compare & pull request"
3. Fill in the PR template
4. Submit for review

### Code Style Guidelines

- **TypeScript**: Strict mode enabled
- **ESLint**: Follow project ESLint config
- **Prettier**: Use default Prettier settings
- **Commits**: Use conventional commits format

### Testing

```bash
# Run frontend tests
npm run test

# Run server tests
cd server && npm run test
```

---

## API Reference

### Tracking Endpoints

#### Initialize Tracking

```http
POST /api/v1/track/init
Content-Type: application/json

{
  "trackingId": "kith_abc123",
  "name": "My App",
  "url": "https://myapp.com"
}
```

#### Track Event

```http
POST /api/v1/track/event
Content-Type: application/json

{
  "trackingId": "kith_abc123",
  "type": "pageview",
  "page": "/dashboard",
  "sessionId": "sess_123"
}
```

### Analytics Endpoints

#### Get Analytics Summary

```http
GET /api/v1/analytics/:trackingId/summary?range=24h
```

#### Get Real-Time Events

```http
GET /api/v1/analytics/:trackingId/events?limit=50
```

#### Get Performance Metrics

```http
GET /api/v1/analytics/:trackingId/performance
```

---

## License

MIT License - see [LICENSE](LICENSE) file for details.

---

## Support

