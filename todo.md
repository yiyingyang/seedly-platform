# Seedly Platform TODO

## Landing Page Features
- [x] Hero section with animated gradient and company carousel (OpenAI, Claude, Uber, Lyft)
- [x] How It Works section (3-step process with icons)
- [x] Why Seedly section (trust, compliance, institutional-grade deals)
- [x] Featured Startups section (mock startup cards)
- [x] Community Impact section (social proof and statistics)
- [x] Call-to-Action section (waitlist signup)
- [x] Footer with links and disclaimer

## Startup Detail Page
- [x] Startup detail page layout with company info
- [x] Investment details (stage, target raise, ROI projections)
- [x] Investment action button and SPV details
- [x] Related startups carousel

## Onboarding Flow
- [x] Waitlist signup form (email capture)
- [x] Email validation and confirmation
- [x] KYC process page (multi-step form)
- [x] Investment agreement acceptance
- [x] Account setup completion page

## NSL Company Detail Page
- [x] NSL company overview page
- [x] Executive team showcase
- [x] Five-card operating system explanation
- [x] Investment thesis and vision
- [x] Contact and partnership information

## Design & Styling
- [x] Global color palette and typography (dark venture-grade theme)
- [x] Responsive design (mobile, tablet, desktop)
- [x] Scroll animations and parallax effects
- [x] Hover effects on interactive elements
- [x] Loading states and error handling

## Database Schema
- [x] Waitlist entries table
- [x] Startup projects table
- [x] User profiles table (KYC data)
- [x] Investment records table

## Backend API Routes
- [x] Waitlist signup endpoint
- [x] Get featured startups endpoint
- [x] Get startup detail endpoint
- [x] User onboarding endpoints (modal-based)
- [x] KYC submission endpoint (placeholder)

## Navigation & Routing
- [x] Home page route
- [x] Startup detail route (dynamic)
- [x] Onboarding flow routes
- [x] NSL company page route
- [x] Navigation header with logo and menu

## Deployment & Polish
- [ ] SEO optimization (meta tags, structured data)
- [ ] Performance optimization
- [ ] Cross-browser testing
- [ ] Accessibility audit
- [ ] Final checkpoint and deployment

## Completed Milestones
- [x] Database schema with waitlist, startups, and investments tables
- [x] tRPC endpoints for waitlist and startup queries
- [x] Dark venture-grade color palette and typography
- [x] Landing page with hero, features, and CTAs
- [x] Highlighted company names in hero section (OpenAI, Claude, Uber, Lyft, Stripe, Figma)
- [x] Startup detail page with investment flow and founder pitch placeholder
- [x] Multi-step onboarding modal with email, KYC, and agreement
- [x] NSL company showcase page with tabbed interface
- [x] NSL Company Details tab with revenue streams and growth trajectory
- [x] NSL Ecosystem tab with five-card system breakdown
- [x] Responsive design across all pages
- [x] Navigation and routing setup
- [x] Scroll animations and hover effects
- [x] All pages fully functional and tested



## Pending Changes
- [x] Change color scheme from green to yellow/gold (following NSL deck)
- [x] Add navigation link to Onboarding page from Home
- [x] Add navigation link to NSL Company page from Home
- [x] Enhance hero section company name highlighting with better styling



## Latest Updates
- [x] Add animated glow effect to company name in hero section
- [x] Change company name color to bright orange (#FF8C00 or similar)
- [x] Add neon-style border box animation around company name



## Current Request
- [x] Remove glow effects from company name for better visibility



## FOMO Features
- [x] Add countdown timer to each featured project
- [x] Display time remaining for investment opportunity
- [x] Create urgency with visual countdown display



## Countdown Timer Enhancements
- [x] Highlight countdown timer with background color
- [x] Increase font size and make timer more prominent
- [x] Add visual emphasis with border or badge styling



## Prediction Market Feature (NEW)
- [x] Create Predictions page with market cards grid
- [x] Generate mock prediction market data (6-8 markets)
- [x] Implement hot market detection logic (high volume/bettor count)
- [x] Add hot market visual styling (fire icon, glowing border)
- [x] Display social signals (volume, bettor count)
- [x] Create real-time activity feed sidebar
- [x] Build trading modal for Buy Yes/No actions
- [x] Add portfolio/P&L summary sidebar
- [x] Integrate Predictions link in navigation
- [x] Test all interactions and responsive design


## Polymarket-Style Design Overhaul
- [x] Add live ticker at top showing fake trades
- [x] Create featured market hero section with large probability display
- [x] Add countdown timer to featured market
- [x] Redesign market cards with huge probability text (2.5rem+)
- [x] Add visual progress bar showing Yes/No ratio
- [x] Implement sparkline charts for 24h trend
- [x] Add animated hot badges (🔥 Trending, 🚀 High Vol)
- [x] Create profit preview in trading modal
- [x] Add top winners leaderboard sidebar
- [x] Add volume leaders sidebar
- [x] Update color scheme (neon green #00FF00, hot pink/red)
- [x] Enhance visual hierarchy and contrast


## "Alive" UI Animations & My Positions Restoration
- [x] Create sticky bottom bar HUD for My Positions
- [x] Add glass-morphism styling to bottom bar
- [x] Implement number rolling/counting animation for percentages and amounts
- [x] Add pulsing animation to live indicators (green dot)
- [x] Create shimmer/shine animation for progress bars
- [x] Add hover scale and glow effects to market cards
- [x] Speed up live ticker animation
- [x] Increase color saturation for neon green and red
- [x] Connect bottom bar P&L to trade actions
- [x] Add drawer expansion for detailed positions
- [x] Animate P&L color changes (green/red) based on value


## Market Detail View Feature
- [x] Create MarketDetail page component
- [x] Build interactive price history chart with time-range toggles
- [x] Generate realistic mock historical data
- [x] Add Resolution Rules section
- [x] Create Activity Feed for market trades
- [x] Build sticky Trading Panel (right column)
- [x] Add Buy YES/NO toggle tabs
- [x] Implement amount input with real-time calculations
- [x] Add Avg Price, Est. Shares, Potential Payout display
- [x] Create Place Bet action button
- [x] Add navigation from market cards to detail view
- [x] Style with neon green/red theme
