Create a fully functional AI-powered Bug Triage Dashboard in React + TailwindCSS (with shadcn/ui) featuring:

🔑 Core Requirements

Dark theme only (no theme switch)
Neon Aqua #00F5D4 as primary accent (buttons, highlights, hover glow)
Deep Violet #5A189A as secondary gradient/accent (sidebars, cards, charts)
Futuristic design with glassmorphism overlays + gradient borders
Typography: Manrope + Inter
Smooth animations (Framer Motion): hover states, section transitions, loading skeletons
Mobile-first responsive design with collapsible sidebar
Interactive charts (Recharts): Bug severity distribution, resolution trends, AI insights
Demo functions only: All buttons trigger placeholder actions (toast alerts)

🔒 Authentication

Login Page
Fields: Email + Password
Gradient-styled Sign In button (Neon Aqua → Deep Violet)
Link to “Sign Up”
Mobile-first card with glassy gradient design

Sign Up Page
Fields: Full Name, Email, Password
Gradient Create Account button
Link to “Already have an account? Log in”
Consistent design with Login Page

Auth Flow
Mock authentication (localStorage persistence)
Redirect → Dashboard after login/signup
Logout clears state → redirect back to login

📊 Dashboard Sections
Sidebar Navigation (Left)
Logo placeholder (TeknoAlata.com)
Menu: Overview, Bug Reports, Analytics, Root Cause, Integrations, Reports, Settings

Collapsible on mobile
1. Overview Dashboard
KPI Cards:
Total Bugs Reported
Critical Bugs Today
Avg. Resolution Time
AI Accuracy %
Line/Bar chart: Bug volume trend
AI Insights Panel: “Top 3 Root Causes Today”
Notifications: Alert banners for critical bugs pending

2. Bug Reports Management
Table: ID, Title, Severity (color-coded badges), Status, Assigned Developer
Filters: Severity, Status, Date
Actions: Assign, Mark Resolved, Export (demo actions)
Gradient hover glow for severity badges

3. Root Cause Analysis
Visualization graph (pie/radar chart) of root causes
AI-generated recommended fixes
Drill-down: Select bug → show probable cause insight

4. Bug Analytics
Historical charts:
Bugs by category (UI, API, DB, Security)
Avg. time-to-resolve
Exportable analytics (demo CSV/PDF export)

5. Integrations
Integration cards (Jira, GitHub, GitLab, Trello)
Neon Aqua hover glow effect
“Connect” buttons (demo only)
Modal placeholder for OAuth

6. Reports
Generate QA Report (demo export)
Preview with bug summary, criticality scores, root cause distribution
Gradient download button

7. Settings
User profile + password update (mock only)
Branding customization (logo placeholder)
API key field (demo action)

🎨 Design System
Dark mode only with Neon Aqua + Deep Violet accents
Rounded-2xl cards, gradient borders, soft shadows
Hover glow animations for cards & buttons
Charts styled consistently for dark theme

⚡ The dashboard should feel enterprise-ready, futuristic, and interactive, built to showcase AI-driven bug triage insights in a dark-themed modern UI.
