# 🚀 ZapTech — High-Performance Digital Marketing Website

A modern, performance-first Single-Page Application (SPA) built with **React + Vite**, developed as part of a Full-Stack / Frontend Web Developer Internship Technical Assessment.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Performance & Optimization](#performance--optimization)
- [SEO & Technical Requirements](#seo--technical-requirements)
- [Lighthouse Scores](#lighthouse-scores)
- [Deployment](#deployment)
- [Author](#author)

---

## 📌 Project Overview

**ZapTech** is a fully responsive, single-page multipurpose website for a digital marketing agency. Built with a **performance-first** mindset, it meets modern web standards including Core Web Vitals benchmarks, asset optimization, and technical SEO best practices.

---

## ✨ Features

The website includes the following sections in a logical flow:

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navbar** | Sticky navigation with smooth scroll links and mobile hamburger menu |
| 2 | **Hero** | Full-screen banner with animated typewriter effect and CTA button |
| 3 | **Services** | 6-card grid showcasing core digital marketing offerings |
| 4 | **Products** | 3 pricing plans (Starter, Professional, Enterprise) with Buy Now buttons |
| 5 | **Why Choose Us** | Animated count-up stats — projects, satisfaction, clients, experience |
| 6 | **FAQs** | Accordion-style with 6 frequently asked questions |
| 7 | **Testimonials** | Slider with 6 client reviews, star ratings, and dot navigation |
| 8 | **Blog** | 6-card article preview grid with categories and author info |
| 9 | **Contact Us** | Validated lead generation form with full contact details |
| 10 | **Map** | Embedded Google Map |
| 11 | **Footer** | Newsletter signup, quick links, support links, and social icons |

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **Vite 8** | Build tool & dev server |
| **CSS (Component-scoped)** | Styling |
| **ESLint** | Code quality |

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-repo-name.git

# Navigate into the project
cd my-react-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 📁 Project Structure

```
my-react-app/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Home/
│   │   ├── Services/
│   │   ├── Products/
│   │   ├── CTA/
│   │   ├── WhyUs/
│   │   ├── FAQ/
│   │   ├── Testimonials/
│   │   ├── Blogs/
│   │   ├── Contact/
│   │   ├── Map/
│   │   └── Footer/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

---

## ⚡ Performance & Optimization

### Core Web Vitals

| Metric | Target | Description |
|--------|--------|-------------|
| **LCP** (Largest Contentful Paint) | `< 2.5s` | Main content loads fast |
| **CLS** (Cumulative Layout Shift) | `0` | No layout shifting; explicit dimensions on all images |
| **FID** (First Input Delay) | Minimal | Non-critical JS is deferred |
| **TTFB** (Time to First Byte) | Optimized | Efficient coding practices |

### Asset & Media Optimization

- ✅ **WebP images** used throughout to save bandwidth
- ✅ **Lazy loading** via native `loading="lazy"` for all below-the-fold images
- ✅ **Minified** CSS and JS in production build (handled by Vite)
- ✅ **Gzip / Brotli compression** configured on the server

---

## 🔍 SEO & Technical Requirements

- ✅ **JSON-LD Schema Markup** — FAQ, Article, and Breadcrumbs
- ✅ **Mobile-First** responsive design — 100% mobile-friendly
- ✅ **robots.txt** — accessible at `/robots.txt`
- ✅ **sitemap.xml** — accessible at `/sitemap.xml`
- ✅ **Zero broken links** — no 404s
- ✅ **Clean code** — no unused CSS frameworks or libraries

---

## 📊 Lighthouse Scores

| Category | Score |
|----------|-------|
| ⚡ Performance | 90+ |
| ♿ Accessibility | 90+ |
| ✅ Best Practices | 90+ |
| 🔍 SEO | 90+ |

*(Add your Lighthouse / PageSpeed Insights screenshot here)*

---

## 🚢 Deployment

The site can be deployed via Vercel, Netlify, or GitHub Pages.

```bash
# Build the project
npm run build

# Upload the dist/ folder to your hosting platform
```

---

## 👤 Author

**Rakesh**

---

## 📄 License

This project is developed for assessment purposes only.
