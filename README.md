<<<<<<< HEAD
# 🌌 Aura — Award-Winning Futuristic 3D Full-Stack Portfolio

A production-ready, enterprise-grade personal portfolio website with a futuristic space moonlit glassmorphic design, 3D WebGL animations, microservices REST API architecture, and an admin management command center.

-

## 🚀 Key Features & Highlights

### 🎨 Design & UI/UX Excellence
* **Futuristic Moonlit Glassmorphism Aesthetic**: Deep space theme (`#030014`), aurora lighting gradients, backdrop blur frosted cards, floating star particles, and soft neon blue & purple highlights.
* **GPU-Accelerated 3D WebGL Graphics**: Built with React Three Fiber, Drei, and custom shader lighting (torus knots, wireframe icosahedrons, floating crystal octahedrons, and particle fields).
* **Butter-Smooth Interactions**: Lenis smooth scrolling, dual-ring interactive animated custom cursor, Framer Motion viewport reveal triggers, magnetic hover buttons, and typewriter text animation loops.
* **Comprehensive 18 Sections**: Hero, About, Skills Matrix, Tech Stack Pillars, Services, Career Experience Timeline, Education, Certifications, Featured Projects, GitHub Stats Contribution Grid, Coding Profiles (LeetCode/HackerRank), Achievements, Executive Testimonials, Technical Blog, Resume Download, Contact Form, Footer, and 404 Error sector.



### ⚡ Technology Stack
* **Frontend**: React 19, TypeScript 5.7, Vite 6, Tailwind CSS v4, Framer Motion, GSAP, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Lenis (`@lenis/react`), Lucide React Icons, React Helmet Async (SEO), React Hook Form, Zod.
* **Backend**: Node.js, Express.js 4.21, MongoDB, Mongoose 8, JWT Authentication, bcryptjs, Nodemailer, Cloudinary CDN integration.

### 🛡️ Admin Dashboard Command Center
* Access route at `/admin/login` (Demo credentials password: `admin123`).
* Full management UI to review contact form transmissions, monitor platform stats, create/delete showcase projects, and update portfolio skills.

---

## 📂 Architecture & Folder Structure

```
Portfolio/
├── client/                     # Frontend Application (React 19 + Vite)
│   ├── public/                 # PWA Manifest, Favicon, SEO Metadata
│   ├── src/
│   │   ├── components/
│   │   │   ├── animations/     # RevealOnScroll, AnimatedCounter, TypingAnimation, GlowCard, MagneticButton
│   │   │   ├── common/         # CustomCursor, GlassCard, SectionHeading, ErrorBoundary, SEOHead, Loader
│   │   │   ├── layout/         # Navbar, Footer, ScrollProgress, PageTransition
│   │   │   ├── sections/       # Hero, About, Skills, TechStack, Services, Experience, Education, Certifications, Projects, GitHubStats, CodingProfiles, Achievements, Testimonials, Blog, Resume, Contact
│   │   │   └── three/          # Scene, ParticleField, FloatingObjects, AuroraBackground
│   │   ├── dashboard/          # Admin Portal (LoginPage, Layout, Overview, ManageProjects, ManageMessages)
│   │   ├── hooks/              # useScrollPosition, useMousePosition, useMediaQuery
│   │   ├── lib/                # api (Axios), constants, utils
│   │   ├── pages/              # HomePage, ProjectDetailPage, BlogPage, BlogPostPage, NotFoundPage
│   │   ├── store/              # useThemeStore, useAuthStore (Zustand)
│   │   ├── types/              # TypeScript Interfaces
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── server/                     # Backend API (Express.js + MongoDB)
│   ├── src/
│   │   ├── config/             # MongoDB connection, Cloudinary, Nodemailer
│   │   ├── controllers/        # auth, project, skill, experience, blog, contact controllers
│   │   ├── middleware/         # JWT auth middleware, Error handler
│   │   ├── models/             # User, Project, Skill, Experience, Education, Blog, Testimonial, Contact Mongoose models
│   │   ├── routes/             # RESTful API route files
│   │   ├── utils/              # ApiError, ApiResponse, asyncHandler
│   │   ├── app.ts
│   │   └── index.ts
│   └── package.json
│
├── package.json                # Workspace Monorepo Root Script Runner
└── README.md
```

---

## 🛠️ Quick Start & Installation

### 1. Install Dependencies
Run from the root directory:
```bash
# Install root dependencies
npm install

# Install client packages
cd client && npm install

# Install server packages
cd ../server && npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` in both root and `server/` directory:
```bash
cp server/.env.example server/.env
```

### 3. Run Development Server
From the root directory:
```bash
npm run dev
```
* **Frontend Site**: `http://localhost:3000`
* **Backend API**: `http://localhost:5000`
* **Admin Login Portal**: `http://localhost:3000/admin/login` (Password: `admin123`)

---

## 📡 REST API Architecture Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/login` | Admin login | No |
| `POST` | `/api/auth/register` | Initial admin account seed | No |
| `GET` | `/api/auth/me` | Retrieve active admin session | Yes |
| `GET` | `/api/projects` | Fetch all portfolio projects | No |
| `GET` | `/api/projects/:slug` | Fetch project details by slug | No |
| `POST` | `/api/projects` | Create new project | Yes |
| `DELETE` | `/api/projects/:id` | Delete project | Yes |
| `GET` | `/api/skills` | Fetch skills matrix | No |
| `GET` | `/api/experience` | Fetch career timeline | No |
| `GET` | `/api/blog` | Fetch published articles | No |
| `POST` | `/api/contact` | Submit user message | No |
| `GET` | `/api/contact` | Fetch admin contact inbox | Yes |

---

## 🌐 Production Deployment Guide

### Frontend Deployment (Vercel)
1. Import the `client/` folder into your Vercel project dashboard.
2. Set Build Command: `npm run build`
3. Set Output Directory: `dist`
4. Add Environment Variable: `VITE_API_URL=https://your-backend-server.onrender.com/api`

### Backend Deployment (Render or Railway)
1. Deploy `server/` directory to Render or Railway.
2. Set Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `PORT=5000`.
3. Set Start Command: `npm start` (or `npx tsx src/index.ts`).

### Database Setup (MongoDB Atlas)
1. Create a free M0 cluster on MongoDB Atlas.
2. Add Network Access IP `0.0.0.0/0` (Allow all for server deployments).
3. Copy connection URI into your `server/.env`.
=======
# Santhanakumar_portfolio
>>>>>>> 86cdaceca7bbaad8731457803fd19a225be52511
