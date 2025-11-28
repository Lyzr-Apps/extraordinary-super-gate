# Company-in-a-Box - Autonomous Product Team UI

## Overview
A Next.js 15 application implementing an Autonomous Product Team UI with a 3-agent workflow (Researcher → Strategist → Builder). This is a template designed to be integrated with Lyzr AI agents later.

## Project Structure
```
/app/project/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main UI (single-page with 3-step workflow)
│   ├── globals.css               # Global styles (Tailwind + CSS variables)
│   └── api/
│       └── agent/route.ts        # AI Agent API placeholder for Lyzr integration
├── src/
│   ├── components/ui/            # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── label.tsx
│   │   ├── table.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   ├── scroll-area.tsx
│   │   └── tooltip.tsx
│   ├── lib/
│   │   └── utils.ts              # cn() for className merging
│   ├── utils/
│   │   ├── jsonParser.ts         # parseLLMJson() utility
│   │   └── aiAgent.ts            # callAIAgent() wrapper
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   └── hooks/                    # Custom React hooks (empty)
```

## Tech Stack
- Next.js 15.5.6 with App Router
- React 19
- TypeScript 5.6
- Tailwind CSS 3.4
- shadcn/ui components (@radix-ui)
- Lucide React for icons

## 3-Step Workflow

### Step 1: Idea & Research (Researcher Agent)
- Input form for product name, description, target market, notes
- "Run Research" button triggers mock research
- Displays competitor table with Name, URL, Headline, Pricing, Negative Review
- TODO: Replace mock with Lyzr Researcher agent call

### Step 2: Strategy (Strategist Agent)
- Disabled until research is complete
- Shows Strategy Summary: Proposed Price, USP, Positioning Headline, Key Differentiators, Target Segment
- "Refine Strategy" button for iteration
- TODO: Replace mock with Lyzr Strategy agent call

### Step 3: Landing Page (Builder Agent)
- Landing page preview with hero, CTA, pricing, features
- Code output area with generated React/HTML
- "Generate Code" and "Copy Code" buttons
- TODO: Replace mock with Lyzr Builder agent call

## Lyzr Integration Points
All agent calls are marked with TODO comments in app/page.tsx:
1. `handleRunResearch()` - Line ~340
2. `handleRefineStrategy()` - Line ~360
3. `handleGenerateCode()` - Line ~380

API route placeholder at `/api/agent/route.ts` ready for Lyzr API integration.

## Development
```bash
cd app/project
npm run dev
```
Server runs on http://localhost:5000

## Recent Changes
- 2025-01-XX: Initial build with complete 3-step workflow UI
- Mock data for competitors, strategy, and landing page generation
- All shadcn/ui components configured and working
