# Bharat Perpetual – IT Systems 🚀

> **Transforming Businesses with Scalable IT Solutions**

A production-ready, professional IT services company website built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Firebase**.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Environment Variables](#-environment-variables)
- [Firebase Setup](#-firebase-setup)
- [Deployment (Vercel)](#-deployment-vercel)
- [Pages Overview](#-pages-overview)

---

## ✨ Features

- 🎨 **Premium dark SaaS design** with glassmorphism and gradient effects
- 📱 **Fully responsive** — mobile-first across all breakpoints
- ⚡ **Framer Motion animations** — smooth scroll-triggered transitions
- 🔥 **Firebase Firestore** — contact & job application submissions
- 📝 **Form validation** — react-hook-form + Zod on both frontend and API
- 🔍 **SEO optimized** — per-page metadata, Open Graph tags, robots.txt
- 🚀 **Next.js App Router** — SSR, ISR, and static pages
- ♿ **Accessible** — semantic HTML, ARIA labels, keyboard navigation
- 🏗️ **Scalable architecture** — clean component structure

---

## 🧱 Tech Stack

| Layer       | Technology                              |
|-------------|------------------------------------------|
| Framework   | Next.js 14 (App Router)                 |
| Styling     | Tailwind CSS v3                         |
| Animations  | Framer Motion                           |
| Forms       | React Hook Form + Zod                   |
| Database    | Firebase Firestore                      |
| Icons       | Lucide React                            |
| Fonts       | Inter + Space Grotesk (Google Fonts)    |
| Deployment  | Vercel (recommended)                    |

---

## 📁 Project Structure

```
/
├── app/
│   ├── layout.js              # Root layout (Navbar + Footer)
│   ├── page.js                # Home page
│   ├── globals.css            # Global styles + design tokens
│   ├── about/page.js          # About page
│   ├── services/page.js       # Services page
│   ├── portfolio/
│   │   ├── page.js            # Portfolio listing
│   │   └── [slug]/page.js     # Case study detail
│   ├── blog/
│   │   ├── page.js            # Blog listing
│   │   └── [slug]/page.js     # Blog post detail
│   ├── contact/page.js        # Contact page + form
│   ├── careers/page.js        # Careers + apply form
│   └── api/
│       ├── contact/route.js   # POST /api/contact
│       └── apply/route.js     # POST /api/apply
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── Hero.js
│   ├── ServicesOverview.js
│   ├── WhyUs.js
│   ├── TechStack.js
│   ├── CaseStudiesPreview.js
│   ├── StatsCounter.js
│   ├── Testimonials.js
│   └── CTABanner.js
├── lib/
│   ├── firebase.js            # Firebase client init
│   └── data.js                # All site content (services, projects, team…)
├── public/
│   └── robots.txt
├── .env.local.example         # Environment variables template
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
# Edit .env.local with your Firebase credentials
```

### 3. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

| Variable | Description | Required |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key | For forms |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | For forms |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID | For forms |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | For forms |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Messaging sender ID | For forms |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID | For forms |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics ID | Optional |
| `RESEND_API_KEY` | Resend API key for email alerts | Optional |

> **Note:** The website functions fully without Firebase. Form submissions will be logged to the console in development mode when Firebase is not configured.

---

## 🔥 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project
2. Click **Add App** → **Web** and register the app
3. Copy the config values into your `.env.local`
4. In the Firebase console, go to **Firestore Database** → **Create database** → Start in **test mode**
5. The following collections will be created automatically:
   - `contacts` — contact form submissions
   - `jobApplications` — career form submissions

### Firestore Security Rules (production)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contacts/{doc} {
      allow create: if request.resource.data.keys().hasAll(['name','email','message']);
    }
    match /jobApplications/{doc} {
      allow create: if request.resource.data.keys().hasAll(['name','email','role']);
    }
  }
}
```

---

## 🚢 Deployment (Vercel)

### Deploy in 3 steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/bharat-perpetual.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Next.js

3. **Add environment variables**
   - In Vercel project settings → **Environment Variables**
   - Add all variables from `.env.local.example`

### Build command
```bash
npm run build
```

### Production checks
- Run `npm run build` locally before deploying to catch any errors
- Test all forms in the deployed environment
- Verify Firestore entries appear in Firebase Console

---

## 📄 Pages Overview

| Page | URL | Description |
|---|---|---|
| Home | `/` | Hero, services, why us, tech stack, case studies, testimonials, CTA |
| About | `/about` | Company story, mission, vision, team, values |
| Services | `/services` | 8 detailed service cards with tech stacks and use cases |
| Portfolio | `/portfolio` | Filterable project cards with metrics |
| Case Study | `/portfolio/[slug]` | Full problem → solution → result breakdown |
| Blog | `/blog` | Article listing with newsletter signup |
| Blog Post | `/blog/[slug]` | Full blog post with related articles |
| Contact | `/contact` | Lead generation form + contact info |
| Careers | `/careers` | Job listings + application form |

---

## 🛠️ Customization

### Update company content
All site content is centralized in `lib/data.js`:
- `services` — service definitions
- `portfolioProjects` — case studies
- `testimonials` — client quotes
- `teamMembers` — team profiles
- `jobOpenings` — career listings
- `blogPosts` — blog articles

### Update branding
- Colors: `tailwind.config.js` → `theme.extend.colors`
- Fonts: `app/globals.css` → Google Fonts import
- Logo: Edit `components/Navbar.js` and `components/Footer.js`

---

## 📧 Support

Built by **Bharat Perpetual IT Systems**  
📧 hello@bharatperpetual.com  
🌐 https://bharatperpetual.com
