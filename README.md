# Zero Emission Vehicles (ZEV) Platform

An interactive educational platform designed to empower drivers with knowledge about Zero-Emission Vehicles (ZEVs). From demystifying EV ownership and charging infrastructure to running customized total-cost-of-ownership comparisons and chatting with an AI assistant, this application serves as a one-stop portal for sustainable transportation.

---

## Key Features

* **ZEVs 101 Guide** — Clear, accessible breakdown of battery electric vehicles (BEVs), plug-in hybrid electric vehicles (PHEVs), and fuel cell electric vehicles (FCEVs).
* **Charging Basics** — Comprehensive guides on Level 1, Level 2, and DC Fast Charging, home installations, public charging networks, and battery care tips.
* **Interactive Cost Calculator** — A multi-step calculator allowing users to compare 5-year ownership costs across electric, hybrid, and gas vehicles based on commute distance, fuel/electricity prices, and maintenance. Includes visual comparison charts.
* **Community & Regional Perks** — Overview of government rebates, HOV lane access, toll discounts, and environmental impacts.
* **Myths vs. Reality** — Fact-checking common misconceptions about range anxiety, battery degradation, winter performance, and grid reliability.
* **AI Chat Assistant** — Integrated chatbot powered by Google Gemini to answer vehicle questions, charging queries, and incentive details in real time.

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
src/
├── app/
│   ├── api/chat/            # Gemini AI route handler
│   ├── charging-basics/     # EV charging guides
│   ├── community-perks/     # Rebates, incentives & benefits
│   ├── cost-calculator/     # Multi-step TCO cost calculator
│   ├── events/              # Community workshops & test-drive events
│   ├── learn/               # Learning hub & quick links
│   ├── myths-rumors/        # Common EV myths & fact-checks
│   ├── zevs-101/            # Introductory guide to zero-emission cars
│   ├── layout.js            # Root layout & theme configuration
│   └── page.js              # Home landing page
├── components/
│   ├── common/              # Layout components (Header, Footer, Navigation)
│   ├── features/            # Feature-specific components (Chatbot launcher & panel)
│   └── ui/                  # Reusable UI widgets
└── public/                  # Static assets & icons
```

---

## Getting Started

### 1. Prerequisites

* Node.js 18.18+ or 20+
* npm, pnpm, or yarn

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/frontend.git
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
