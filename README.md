# G-Tech AnthoFlock Developer Team Platform (`anthoflock-dev-platform`)

> **Proprietary & Invite-Only Engineering Hub** — Hosted on Cloudflare Pages, gated by strict login-only authorization, and governed under a custom **All Rights Reserved** license.

---

## Table of Contents

- [Overview](#overview)
- [Core Principles & Security Architecture](#core-principles--security-architecture)
- [Repository Structure](#repository-structure)
- [Detailed File & Module Breakdown](#detailed-file--module-breakdown)
- [Currency & Governance System (Flock Bits & Flock King)](#currency--governance-system-flock-bits--flock-king)
- [Onboarding Audio & Post-Login Experience](#onboarding-audio--post-login-experience)
- [Connected G-Tech AnthoFlock Ecosystem](#connected-g-tech-anthoflock-ecosystem)
- [Cloudflare Environment Variables & Setup](#cloudflare-environment-variables--setup)
- [License & Access Rules](#license--access-rules)

---

## Overview

**G-Tech AnthoFlock Developer Team Platform** (`anthoflock-dev-platform`) is the private engineering workspace built by **G-Tech Antho Flock** (founded by **Precious Ifeanyichukwu Godfrey**, also known as **Scientist Godfrey** / **Gomo**). It serves as the control center for vetted builders, coordinating:

- Invite-only, login-only authentication (no public sign-up).
- Server-side credential isolation for multi-project Firebase and Supabase backends.
- Role-separated portals for the **Architect** (lead/administrative view) and **Registered Sub-Developers**.
- Virtual economy and governance mechanics powered by **Flock Bits** and **Flock King** tiers.
- Direct integration across the five platforms in the G-Tech AnthoFlock ecosystem.

---

## Core Principles & Security Architecture

1. **Zero Public Registration:** Accounts are issued and approved directly by leadership. Unauthenticated visitors are restricted to the introduction landing page (`index.html`) and authorization gateway (`modules/authenticator-guard.html`).
2. **Server-Side Credential Isolation:** Multi-project Firebase JSON configs and Supabase keys are stored in Cloudflare Pages environment variables and accessed through server-side functions (`functions/FIREBASE_CONFIG.js`, `functions/SUPABASE_CONFIG.js`, and `functions/api/`). Nothing is dumped into browser consoles or exposed on public routes.
3. **Defense-in-Depth Guarding:** Client-side route guards work alongside server-side verification so users cannot bypass authentication or manipulate session states directly in the browser.
4. **Modular Separation:** Core entry/legal files live at the repository root, while visual assets, edge functions, and feature portals are cleanly separated into `assets/`, `functions/`, and `modules/`.

---

## Repository Structure

```text
anthoflock-dev-platform/
├── assets/
│   ├── flockBit-currency.jpg
│   ├── flockKing-currency.jpg
│   ├── g-tech-anthoflock-developer-community.png
│   └── readme.md
├── functions/
│   ├── api/
│   ├── FIREBASE_CONFIG.js
│   └── SUPABASE_CONFIG.js
├── modules/
│   ├── architect-portal/
│   │   ├── advertisement-architect.html
│   │   └── updates-architect.js
│   ├── developer-register-modules/
│   │   ├── developer-controls.html
│   │   └── developer-dashboard.html
│   ├── global-encryption/
│   │   └── global-css.css
│   └── authenticator-guard.html
├── LICENSE
├── README.md
└── index.html
