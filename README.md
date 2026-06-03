# Glynac WMS — Wealth Management System

A modern executive dashboard for wealth management operations, built with Vite, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Vite** — build tool
- **React 18** — UI framework
- **TypeScript** — type safety
- **Tailwind CSS** — styling
- **shadcn/ui** — component library
- **Recharts** — data visualization
- **React Router** — client-side routing

## Project Structure

```
src/
├── components/
│   ├── ui/                  # shadcn/ui base components (49 components)
│   ├── insights/            # Core dashboard components
│   │   ├── views/           # All 12 navigation views
│   │   ├── NavigationSidebar.tsx
│   │   ├── TopHeader.tsx
│   │   └── ...widgets
│   └── dashboard/           # Glynac-specific dashboards
│       ├── advisor/         # Advisor dashboard
│       ├── operations/      # Operations dashboard
│       └── compliance/      # Governance & compliance dashboard
├── pages/
│   ├── Index.tsx            # Main SPA entry
│   └── NotFound.tsx
├── hooks/                   # Custom React hooks
├── lib/                     # Utility functions
└── integrations/            # Backend integrations (stubbed)
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/glynac-wms.git

# Navigate into the project
cd glynac-wms

# Install dependencies
npm install

# Start the development server
npm run dev
```

App runs at `http://localhost:8080`

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## Dashboards

| View | Description |
|------|-------------|
| Executive Overview | KPI cards, AUM charts, advisor leaderboard, operations pulse |
| Advisor Dashboard | Portfolio summary, client list, performance insights |
| Operations Dashboard | Transaction throughput, resource utilization, system health |
| Governance & Risk | Regulatory compliance, risk matrix, audit trail |
| Client Management | Full client list with search and filters |
| Alerts Center | System-wide alerts and notifications |
| Reports & Analytics | Data exports and reporting tools |
| AI Assistant | Intelligent query interface |

## Deployment

This project is configured for Vercel deployment out of the box.

```bash
npm run build
# Output goes to /dist
```

## License

Private — Springer Capital / Glynac WMS
