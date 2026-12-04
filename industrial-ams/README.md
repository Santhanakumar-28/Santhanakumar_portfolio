# 🏭 IndustrialAMS — Industrial Asset Management & Maintenance Tracking System

<div align="center">

![IndustrialAMS Banner](https://img.shields.io/badge/IndustrialAMS-v1.0.0-22D3EE?style=for-the-badge&logo=react&logoColor=white)
![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=flat-square&logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2.x-FF6B6B?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**A premium, award-winning enterprise SaaS dashboard for industrial asset management**  
**featuring glassmorphism UI, live simulation engine, and intelligent maintenance tracking.**

*Designed for large manufacturing companies like Hyundai Motor India, Tata Steel, and Mahindra.*

</div>

---

## Table of Contents

1. [Project Overview](#-project-overview)
2. [Live Simulation Engine](#-live-simulation-engine)
3. [Maintenance Solved Flow](#-maintenance-solved-flow)
4. [Application Modules](#-application-modules-16-total)
5. [Design System](#-design-system)
6. [Tech Stack](#-tech-stack)
7. [Getting Started](#-getting-started)
8. [Project Structure](#-project-structure)
9. [Color Palette](#-color-palette)
10. [Key Features Deep Dive](#-key-features-deep-dive)
11. [Data Flow Architecture](#-data-flow-architecture)
12. [MERN Integration Path](#-mern-integration-path)

---

## Project Overview

**IndustrialAMS** is a full-stack-ready, production-grade **Computerized Maintenance Management System (CMMS)** frontend built with React + Vite. It simulates a real industrial environment where machines operate 24/7, sensors stream live data, faults appear dynamically, and maintenance teams respond in real-time.

The system is purpose-built for **heavy manufacturing environments** with features that mirror enterprise-level CMMS tools like SAP Plant Maintenance, IBM Maximo, and Infor EAM — but with a drastically more modern, glassmorphism-first UI that feels like **Linear meets Apple Vision OS meets Vercel**.

---

## Live Simulation Engine

> This is the most critical architectural decision in the entire project. Every value you see on screen is not static — it is dynamically computed by a real-time simulation loop running in the browser.

### How It Works

The simulation engine lives entirely inside `src/context/AppContext.jsx` and uses a `setInterval` loop that fires **every 3 seconds** (one tick).

```
Tick Rate:  Every 3 seconds
Engine:     useEffect + setInterval + useRef(tick counter)
Scope:      15 assets x multiple sensors + KPI counters + chart data
```

### Tick-by-Tick Behavior

#### Every Single Tick (3 seconds) — Sensor Streams

Each of the 15 assets receives randomized delta updates:

| Sensor | Normal Assets | Faulty Assets |
|--------|--------------|---------------|
| Health | +/- 1.2% random walk | Slowly degrades (-0.5% per tick) |
| Temperature | +/- 2 degrees C random walk | Continuously rising (+0.8 per tick) |
| Vibration | +/- 0.3 mm/s random walk | Continuously rising (+0.2 mm/s per tick) |

This creates realistic sensor noise — values never stay static, they oscillate naturally around a mean, just like real industrial IoT sensors.

```javascript
// Sensor update logic (simplified)
const hDelta = (Math.random() - 0.5) * 1.2;
const newHealth = Math.min(100,
  Math.max(asset.status === 'fault' ? 10 : 40,
    asset.health + (asset.status === 'fault' ? -0.5 : hDelta)
  )
);
```

**Key design decision:** Faulty assets have clamped minimums (health never goes below 10%) and rising limits (temp caps at 120 degrees C) — this prevents the simulation from generating absurd values while still communicating increasing urgency visually.

---

#### Every 10 Ticks (30 seconds) — KPI Counter Updates

Dashboard KPI cards refresh with randomized walk values:

- **Health Score** — +/- 1.5% per cycle (range: 60-99%)
- **Equipment Availability** — +/- 0.8% per cycle (range: 70-99%)
- **MTTR** — +/- 0.3h per cycle (range: 2-12 hours)
- **Asset Utilization** — +/- 1.2% per cycle (range: 60-95%)

These updates trigger the **AnimCounter** component's smooth counting animation — numbers roll to their new value using a cubic-ease easing function over 600ms, exactly like a live stock ticker.

---

#### Every 15 Ticks (45 seconds) — Live Chart Append

A new data point is appended to the Downtime Trend area chart:

```javascript
const newPoint = {
  time: 'HH:MM',            // Current wall clock time
  planned: random(1-4),     // Planned downtime hours
  unplanned: random(0-4),   // Unplanned downtime hours
  cost: random(4000-12000), // Maintenance cost
  oee: random(72-87),       // OEE percentage
};
// Chart maintains a rolling window of last 20 points
trend: [...prev.trend.slice(-19), newPoint]
```

This makes the Downtime Trend chart literally grow in real-time as you watch — new bars/lines appear and old ones scroll off the left edge.

---

#### Every 30 Ticks (90 seconds) — Automatic Fault Simulation

The most dramatic simulation event:

```javascript
// Only triggers if < 2 assets are currently faulted
// Targets assets with health < 60% (vulnerable assets)
if (faultCount < 2 && candidates.length > 0) {
  const target = candidates[randomIndex];
  target.status = 'fault';
  // Toast notification fires: "Asset entered FAULT state!"
  // Dashboard KPIs update: activeMachines--, runningMaint++
}
```

**Why this design?**
- The `faultCount < 2` guard prevents catastrophic cascade failures
- Only targeting assets with health below 60% makes physical sense — healthy machines don't suddenly fail
- The toast notification system fires simultaneously, mimicking a real SCADA alarm

---

## Maintenance Solved Flow

> When maintenance is completed, clicking "Mark Maintenance Solved" triggers a carefully orchestrated state transition that restores the asset to normal operation across ALL modules simultaneously.

### The Full Resolution Chain

```
User clicks "Mark Maintenance Solved" / "Mark Solved"
    |
    v
resolveMaintenanceAction(assetId, workOrderId?)
    |
    |-- Asset State Update
    |       status: 'fault' --> 'running'
    |       health: +25% (partial recovery, not instant 100%)
    |       temp:   -20 degrees C (cooling down after repair)
    |       vibration: -3 mm/s (stabilization)
    |
    |-- Work Order Update (if linked)
    |       status: 'open'/'progress' --> 'completed'
    |
    |-- Breakdown Record Update
    |       resolved: false --> true
    |
    |-- History Entry Created (auto)
    |       type: 'Corrective'
    |       date: today
    |       desc: "Corrective maintenance completed"
    |       duration: random 2-10h
    |       cost: random 10000-40000
    |
    |-- Live KPI Update
    |       activeMachines: +1
    |       runningMaint: -1
    |       pendingWO: -1
    |
    +-- Toast Notification
            "Maintenance resolved! Asset returned to RUNNING state."
```

### Where You Can Trigger Resolution

The "Mark Maintenance Solved" button appears in 4 different locations:

| Location | Button Label | Component |
|----------|-------------|-----------|
| Asset Details page (hero card) | Mark Maintenance Solved | AssetDetails.jsx |
| Breakdown Reporting page | Mark Solved | BreakdownReporting.jsx |
| Corrective Maintenance kanban | Solved | CorrectiveMaintenance.jsx |
| Dashboard fault banner | Resolve Now (navigates to Breakdowns) | Dashboard.jsx |

### Why Health Recovers Partially (+25%), Not Fully (100%)

This is intentional and realistic. When a machine comes back from corrective maintenance:
- Bearings are replaced but other components still have wear
- Temperature needs time to return to normal operating range
- Calibration may be needed before full performance is restored

So health recovers to `Math.min(100, health + 25)` — enough to show it is working again, but acknowledging that the asset is not like new. Subsequent PM tasks and normal sensor variance will restore it further over time.

---

## Application Modules (16 Total)

### 1. Login and Authentication (/login)
- Split-panel layout: animated aurora mesh left + glass login card right
- Floating label inputs with cyan neon focus glow
- Animated submit button with spinner loading state
- Demo credentials pre-filled (any email/password works)

### 2. Dashboard (/dashboard)
- 8 KPI Cards with animated counters (cubic-ease roll animation)
- Downtime Trend Area Chart — live-updating every 45 seconds
- Downtime Causes Donut Chart — top 5 root causes with color coding
- Monthly Cost Bar Chart — PM vs CM cost comparison by month
- Asset Utilization Progress Bars — by machine category with gradient fills
- Live Equipment Status Table — all 15 assets, sensor data refreshing every 3 seconds
- Recent Activities Feed — latest work orders and maintenance events
- Fault Alert Banner — appears automatically when assets fail, with "Resolve Now" CTA

### 3. Asset Management (/assets)
- Filter bar: search + category dropdown + status tabs (all/running/idle/fault/maintenance/offline)
- Summary cards: Total / Running / Fault / Maintenance counts
- Responsive grid of Asset Cards with SVG Health Rings, live sensor readings, status badges
- Fault cards pulse red border continuously

### 4. Asset Details (/assets/:id)
- Dynamic route — works for any of the 15 assets
- Hero banner with icon, name, status, model, health ring, live sensor strip
- **"Mark Maintenance Solved" button** — appears only for fault/maintenance assets
- Four tabs: Overview / History / Work Orders / Analytics
- 14-day performance trend charts (health, temperature, vibration)

### 5. Preventive Maintenance (/preventive)
- Monthly calendar pill selector (Jan through Dec)
- Status-coded PM task list: Overdue / Due Today / Upcoming / Scheduled / Completed
- Each task shows checklist items, frequency, assigned technician, estimated duration

### 6. Corrective Maintenance (/corrective)
- Priority-based Kanban board: Critical to High to Medium to Low columns
- Each column color-coded with matching header and card borders
- Task cards show elapsed time, assignee, WO ID, asset name
- **"Solved" button** per card — triggers full maintenance resolution chain

### 7. Work Order Management (/work-orders)
- Status pipeline: Open to In Progress to Completed with counts and progress bars
- Full filterable data table with all work order fields
- Inline Start / Complete action buttons per row
- "New Work Order" modal with full form

### 8. Breakdown Reporting (/breakdowns)
- Live fault asset banner auto-populates from the simulation engine
- Active breakdowns sorted by severity (Critical to High to Medium to Low)
- Left-side colored severity indicator bar per card
- Elapsed downtime counter and estimated cost calculation per breakdown
- **"Mark Solved" button** per breakdown — triggers full resolution chain
- Resolved breakdowns section with muted styling

### 9. Technician Assignment (/technicians)
- Grid of technician cards with live status dot (Available / Busy / Offline)
- Skill tags with category-specific accent colors
- Workload progress bar that changes color: green below 50%, amber below 80%, red above 80%
- Click card to expand and see active work orders

### 10. Maintenance History (/history)
- Animated vertical timeline with alternating PM (green check) / CM (amber wrench) icons
- Each entry: type badge, asset name, description, date, technician, duration, cost
- New entries auto-appended when maintenance is resolved

### 11. Analytics (/analytics)
- 5 OEE Gauges — semicircle SVG charts for OEE, Availability, Performance, Quality, Utilization
- Monthly OEE Trend — 4-line chart (OEE, Availability, Performance, Quality) for Jan through Jul
- Asset Performance Comparison — grouped bar chart (Health / Uptime / OEE per asset)

### 12. Downtime Analysis (/downtime)
- Pareto Chart — Top 5 downtime causes with colored bars
- Planned vs Unplanned Area Chart — monthly stacked comparison
- Asset Downtime Ranking Table with progress bars, costs, and percentage of total

### 13. Reports (/reports)
- 6 Report Template cards with preview icons
- Click to select, then configure date range and location
- Animated generate progress bar (100% in 1.6 seconds)
- Export buttons: PDF / Excel / CSV (enabled after generation)

### 14. User Management (/users)
- Role-coded user table: Admin (purple) / Manager (blue) / Technician (cyan) / Viewer (gray)
- Online status indicators per user row
- Invite User modal with name, email, and role fields — adds to table live
- Remove user button per row

### 15. Settings (/settings)
- Profile tab: Edit name, email, phone, department
- Notifications tab: 6 toggle switches for different notification types
- Appearance tab: 6 accent color swatches and display options toggles
- Security tab: Password change form and API key management

---

## Design System

### Philosophy

The design follows a "Dark Glass Industrial" aesthetic — combining the precision of industrial interfaces with the premium feel of modern SaaS products. Think Raycast meets SCADA meets Apple Vision Pro.

### Glassmorphism Tiers

```css
.glass        — 18px blur, rgba(255,255,255,0.06) — Standard cards
.glass-sm     — 12px blur, rgba(255,255,255,0.05) — Compact elements
.glass-strong — 24px blur, rgba(255,255,255,0.10) — Modals, login form
.glass-dark   — 18px blur, rgba(0,0,0,0.35)       — Nested elements
```

### Aurora Background

Three layered radial gradient orbs animate with sinusoidal drift at different speeds (15s, 18s, 22s cycles), creating a living, breathing background that never repeats exactly. The four aurora colors are:

- Blue (rgba 59,130,246 at 12% opacity) — top-left, 18 second cycle
- Purple (rgba 139,92,246 at 10% opacity) — bottom-right, 22 second cycle
- Cyan (rgba 34,211,238 at 7% opacity) — center, 15 second cycle
- Emerald (rgba 16,185,129 at 6% opacity) — bottom-left, 20 second cycle

### Status Dot System

| Status | Color | Animation |
|--------|-------|-----------|
| Running | Emerald #10B981 | Pulse glow, 2s cycle |
| Fault | Rose #EF4444 | Fast pulse, 1s cycle |
| Maintenance | Purple #8B5CF6 | Pulse glow, 1.5s cycle |
| Idle | Amber #F59E0B | Static glow |
| Offline | Gray #6B7280 | No animation |

---

## Tech Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| Framework | React 18 | Component architecture |
| Build Tool | Vite 5 | Fast HMR dev server |
| Routing | React Router DOM 6 | Client-side routing, dynamic routes |
| Styling | Tailwind CSS 3 | Utility-first CSS with custom design tokens |
| Charts | Recharts 2 | Area, Bar, Line, Pie charts |
| Icons | Lucide React | 500+ crisp SVG icons |
| State | React Context API | Global state and live simulation engine |
| Fonts | Google Fonts | Inter (display + body) and Geist Mono (code) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Navigate to the project directory
cd industrial-ams

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Login
Use any email and password — the demo accepts any credentials and routes you to the Dashboard.

Default demo user: admin@industrialams.com

### Production Build

```bash
npm run build
npm run preview
```

---

## Project Structure

```
industrial-ams/
|-- index.html                       # SEO-optimized entry point, Google Fonts preload
|-- tailwind.config.js               # Full custom design token system
|-- postcss.config.js                # PostCSS with Tailwind plugin
|-- README.md                        # This file — deep technical documentation
|
+-- src/
    |-- main.jsx                     # React 18 root mount
    |-- App.jsx                      # Router + auth guard + AppProvider
    |-- index.css                    # Global CSS design system:
    |                                #   glassmorphism classes, aurora animation,
    |                                #   neon glows, status dots, badges, utilities
    |
    |-- context/
    |   +-- AppContext.jsx           # LIVE SIMULATION ENGINE
    |                                #   15 assets with live sensor streams
    |                                #   3-second tick loop (setInterval)
    |                                #   resolveMaintenanceAction() — the core flow
    |                                #   Toast notification system
    |                                #   Work order CRUD helpers
    |
    |-- components/
    |   |-- layout/
    |   |   |-- AppLayout.jsx        # Root layout: aurora bg + sidebar + topnav
    |   |   |-- Sidebar.jsx          # Glass sidebar with active indicator and health bar
    |   |   +-- TopNav.jsx           # Floating top bar, search, live machine count
    |   +-- ui/
    |       +-- ToastContainer.jsx   # Slide-in toast notification stack (top-right)
    |
    +-- pages/
        |-- Login.jsx                # Split-panel auth page
        |-- Dashboard.jsx            # Main overview: 8 KPIs + 4 charts + live table
        |-- AssetManagement.jsx      # Asset grid with health rings and filters
        |-- AssetDetails.jsx         # Asset deep-dive + MARK MAINTENANCE SOLVED button
        |-- PreventiveMaintenance.jsx# PM scheduler with monthly calendar
        |-- CorrectiveMaintenance.jsx# Kanban board + SOLVED button per card
        |-- WorkOrderManagement.jsx  # Full WO table + create modal
        |-- BreakdownReporting.jsx   # Active faults + MARK SOLVED button per breakdown
        |-- TechnicianAssignment.jsx # Team cards with workload bars and skill tags
        |-- MaintenanceHistory.jsx   # Animated vertical timeline with PM/CM events
        |-- Analytics.jsx            # OEE gauges + multi-line performance charts
        |-- DowntimeAnalysis.jsx     # Pareto + stacked area + asset rankings table
        |-- Reports.jsx              # Template gallery + export generator
        |-- UserManagement.jsx       # User table + invite modal
        +-- Settings.jsx             # Tabbed settings: Profile/Notifs/Appearance/Security
```

---

## Color Palette

```
Background:     #09090B    — Near-black charcoal (the foundation)
Surface:        rgba(255,255,255,0.06)  — Glass base for cards
Glass Border:   rgba(255,255,255,0.10)  — Subtle dividers

Cyan:           #22D3EE    — Primary accent, live indicators, search focus glow
Blue:           #3B82F6    — Secondary accent, buttons, chart series
Purple:         #8B5CF6    — Admin roles, maintenance states, gauge fills
Emerald:        #10B981    — Running/healthy state, success confirmations
Amber:          #F59E0B    — Idle/warning state, PM overdue indicators
Rose:           #EF4444    — Fault/critical/error states, danger zones

Text Primary:   #FFFFFF    — Main headings and values
Text Secondary: rgba(255,255,255,0.45)  — Labels, descriptions, captions
Text Muted:     rgba(255,255,255,0.25)  — Timestamps, metadata, placeholders
```

---

## Key Features Deep Dive

### Animated Counter Component

Every KPI number uses a custom requestAnimationFrame animation with cubic ease-out:

```javascript
function AnimCounter({ value, decimals = 0 }) {
  useEffect(() => {
    const start = prev.current;
    const end = value;
    const startTime = performance.now();
    const frame = (now) => {
      const t = Math.min((now - startTime) / 600, 1);
      const ease = 1 - Math.pow(1 - t, 3);  // Cubic ease-out
      setDisplay(start + (end - start) * ease);
      if (t < 1) requestAnimationFrame(frame);
      else prev.current = end;
    };
    requestAnimationFrame(frame);
  }, [value]);
}
```

This creates the satisfying rolling ticker effect seen on financial dashboards and data terminals.

### SVG Health Ring

The health ring is a pure SVG stroke-dasharray animation with no canvas or charting library:

```javascript
// stroke-dasharray controls what fraction of the circle arc is visible
// The filled portion = (value / 100) * full circumference
// Color transitions: green (health > 70%) to amber (> 45%) to red (< 45%)
// CSS transition on stroke-dasharray produces smooth fill animation on update
const dash = (value / 100) * (2 * Math.PI * radius);
```

### Glassmorphism Tooltip (Recharts Custom)

Every chart uses a custom tooltip that renders as a frosted glass panel:

```jsx
const GlassTooltip = ({ active, payload, label }) => (
  <div style={{
    background: 'rgba(9,9,11,0.95)',
    border: '1px solid rgba(255,255,255,0.12)',
    backdropFilter: 'blur(16px)',
    borderRadius: 10,
    padding: '8px 12px',
  }}>
    {payload.map(p => <p style={{ color: p.color }}>{p.name}: {p.value}</p>)}
  </div>
);
```

### Card Hover Lift

The .card-hover class creates a 3px lift with enhanced shadow on hover using GPU-compositable properties only:

```css
.card-hover:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 48px rgba(0,0,0,0.5),
              inset 0 1px 0 rgba(255,255,255,0.14);
  border-color: rgba(255,255,255,0.2);
}
```

---

## Data Flow Architecture

```
Browser Tab Opens
       |
       v
  AppProvider mounts
       |
       |-- Initializes 15 assets with mock data
       |-- Starts setInterval (3000ms tick loop)
       +-- Sets up all context values and callbacks
              |
              v
    Every 3s: tick fires, assets update sensors
              |
              |-- Every 10 ticks: liveKPI updates, AnimCounters re-render
              |-- Every 15 ticks: liveChartData.trend gets new point
              +-- Every 30 ticks: random fault simulation
                        |
                        v (fault triggered)
                  Asset status = 'fault'
                  Toast notification fires
                  KPIs adjust: activeMachines--, runningMaint++
                        |
                  User sees fault on Dashboard, Breakdowns page
                        |
                  User clicks "Mark Solved" button
                        |
                        v
                  resolveMaintenanceAction() runs
                        |
                        |-- Asset: status = 'running', health +25%, temp -20
                        |-- Work Order: status = 'completed'
                        |-- Breakdown: resolved = true
                        |-- History: new entry prepended
                        |-- KPIs: activeMachines++, runningMaint--, pendingWO--
                        +-- Toast: "Asset returned to RUNNING state"
```

---

## MERN Integration Path

This frontend is designed to connect directly to a MERN backend. Replace mock data in AppContext.jsx with API calls:

```
React Frontend (this project)
       |
       | REST API / WebSocket
       v
Express.js Backend
       |
       |-- GET  /api/assets           Replace INITIAL_ASSETS
       |-- POST /api/assets           Add new asset
       |-- PATCH /api/assets/:id      Update asset status and sensor data
       |-- GET  /api/work-orders      Replace INITIAL_WORK_ORDERS
       |-- POST /api/work-orders      addWorkOrder()
       |-- PATCH /api/work-orders/:id updateWorkOrderStatus()
       |-- POST /api/maintenance/resolve  resolveMaintenanceAction()
       +-- WS   /api/live-feed        Replace setInterval with real IoT stream
              |
              v
        MongoDB Atlas
        Collections: assets, workOrders, maintenanceHistory, users, breakdowns
```

To connect to a real backend, replace the setInterval simulation with a WebSocket connection to your IoT data broker (MQTT, OPC-UA, or a custom Node.js event stream).

---

## Performance Notes

All CSS animations use GPU-compositable properties only: transform, opacity, filter, and SVG stroke-dasharray. No top, left, width, height, or margin animations are used — these cause layout reflow which drops frame rate.

The chart rolling window (last 20 points) prevents unbounded array growth in the live simulation. Recharts ResponsiveContainer lazily re-measures only on viewport resize, not on data updates.

---

## License

MIT License — Free for personal, educational, and commercial use.

---

Built with care for the future of industrial maintenance.

IndustrialAMS — Where glassmorphism meets the factory floor.
