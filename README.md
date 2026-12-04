# Charging Forward — Zero Emission Vehicles (ZEV) Platform

An interactive educational platform designed to empower drivers with knowledge about Zero-Emission Vehicles (ZEVs). From demystifying EV ownership and charging infrastructure to running customized total-cost-of-ownership comparisons and chatting with an AI assistant, this application serves as a one-stop portal for sustainable transportation.

---

## Key Features

* **ZEVs 101 Guide** — Clear, accessible breakdown of electric vehicles (EVs), plug-in hybrid electric vehicles (PHEVs), and hydrogen vehicles, plus maintenance and home charging basics.
* **Charging Basics** — Guides on power vs. energy (kW vs. kWh), Level 1, Level 2, and DC Fast Charging, connector types, charging speed factors, and finding public charging.
* **Interactive Cost Calculator** — A multi-step calculator allowing users to compare total cost of ownership across electric (BEV), plug-in hybrid (PHEV), and gasoline vehicles by vehicle category, Canadian province/territory, ownership period, driving profile, energy prices, and rebates. Includes visual comparison charts.
* **Learning Hub & Course Topics** — Structured EV myth-busting course covering six key topics, with an interactive quiz and results review for Manufacturing Harms.
* **Community Events** — Directory of upcoming and past local EV test-drive and informational events.
* **Myths & Rumors** — Fact-checking common EV misconceptions around cost, public charging availability, driving range, and cold Canadian winters, paired with a full cost guide.
* **AI Chat Assistant (Joules)** — Integrated chatbot powered by Google Gemini to answer questions about EV lifestyle fit, charging, range, winter driving, and maintenance.

---

## Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router)
* **UI & Styling:** [Material-UI (MUI v9)](https://mui.com/), Emotion
* **Data Visualization:** [Recharts](https://recharts.org/)
* **AI Integration:** Google Gemini API (`/api/chat`)
* **Markdown Rendering:** `react-markdown`, `remark-gfm`

---

## Project Structure

```text
├── public/                    # Static assets, backgrounds & SVG icons
└── src/
    ├── app/
    │   ├── api/chat/          # Gemini AI route handler
    │   ├── charging-basics/   # EV charging guides & full guide
    │   ├── cost-calculator/   # Multi-step TCO cost calculator
    │   ├── events/            # Community EV events
    │   ├── learn/             # Learning hub, course topics & quiz
    │   ├── myths-rumors/      # Common EV myths & cost guide
    │   ├── zevs-101/          # Introductory guide to ZEVs
    │   ├── layout.js          # Root layout & MUI cache provider
    │   └── page.js            # Home landing page
    └── components/
        ├── common/            # Layout components (Header, Footer, Navigation)
        ├── features/          # Feature components (Chatbot launcher & panel)
        └── ui/                # UI component placeholders
```

---

## Getting Started

### 1. Prerequisites

* Node.js 20.9+
* npm, pnpm, or yarn

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/idsp-3380-charging-forward/frontend.git
cd frontend
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env.local
```

Add your Google Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Build for Production

```bash
npm run build
npm run start
```
