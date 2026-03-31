# 💧 Empathy Water Purifier

> **Pure Water for Every Home** — A professional water purifier platform focused on rural and semi-urban families in India.

---

## 📋 Project Overview

Empathy Water Purifier is a modern, responsive multi-page website built with **pure HTML, CSS, and JavaScript** (no frameworks). The platform connects rural and semi-urban families with affordable water purification services, covering installation, maintenance, and filter replacement.

---

## ✨ Features

### Landing Page (`index.html`)
- 🎯 Animated **Hero Section** with background image and call-to-action buttons
- 📊 **Live Counter Animation** for stats (Families served, Villages covered, etc.)
- 🌿 **About Section** with mission statement and key highlights
- 🔧 **Services Section** with 3 service cards (Installation, Maintenance, Filter Replacement)
- ⭐ **Why Choose Us** section with 6 feature cards in glassmorphism style
- 💬 **Testimonials** from real-sounding rural customers
- 📞 **Contact Form** with validation and success feedback
- 📌 Complete **Footer** with navigation, social links, and copyright

### Auth Pages (`register.html` / `login.html`)
- 🖼️ Premium **Two-Panel Layout** — image side + form side
- ✅ **Real-time Form Validation** with inline error messages
- 🔐 **Password visibility toggle**
- 💾 **LocalStorage-based Authentication** (no backend needed)
- 🔄 **Auto-redirect** to dashboard after login/register
- 🛡️ Auth guard — already logged-in users skip to dashboard

### Dashboard (`dashboard.html`)
- 👤 Personalized **Welcome Banner** with time-based greeting
- 📊 **Stats Cards** (Bookings, Services Done, Filter Days, Rating)
- 🗂️ **Sidebar Navigation** with active state tracking
- 📱 **Mobile-responsive sidebar** with overlay toggle
- 📅 **Book Service Modal** with form validation and localStorage booking storage
- 🖼️ **Image Banners** related to water service in villages
- ⚡ **Quick Actions**: Book, Call Support, User Guide, Refer & Earn
- 👤 **User Info Card** populated from localStorage
- 🔔 **Toast notifications** for all actions
- 🚪 **Logout functionality** with confirmation

---

## 📁 Folder Structure

```
empathy water purifier/
├── index.html          # Landing Page
├── register.html       # User Registration
├── login.html          # User Sign In
├── dashboard.html      # User Dashboard
│
├── css/
│   ├── styles.css      # Landing page styles (design system, navbar, sections)
│   ├── auth.css        # Auth pages styles (two-panel layout, form styles)
│   └── dashboard.css   # Dashboard styles (sidebar, cards, modal)
│
├── js/
│   ├── main.js         # Landing page JS (navbar, scroll, animations, contact form)
│   ├── auth.js         # Auth JS (register, login, validation, localStorage)
│   └── dashboard.js    # Dashboard JS (user info, booking, quick actions, logout)
│
├── images/
│   ├── hero-family.png         # Hero section background (rural family)
│   ├── village-environment.png # About section + auth visual background
│   ├── technician-install.png  # Service card + dashboard banner
│   ├── clean-water.png         # Dashboard banner
│   ├── happy-family.png        # Login visual + dashboard banner
│   ├── filter-maintenance.png  # Service card (maintenance)
│   ├── service-van.png         # Service imagery
│   └── purifier-product.png    # Product / filter replacement
│
└── README.md           # This file
```

---

## 🖼️ Image Usage

All images are AI-generated, realistic rural/village-themed visuals stored in `/images/`. They depict:

| File | Usage | Description |
|------|-------|-------------|
| `hero-family.png` | Hero background | Rural Indian family drinking clean water |
| `village-environment.png` | About + Auth visual | Village environment with green fields |
| `technician-install.png` | Service card + Dashboard | Technician installing purifier in rural home |
| `clean-water.png` | Dashboard banner | Crystal clear water from purifier |
| `happy-family.png` | Login visual + Dashboard | Happy family with clean water |
| `filter-maintenance.png` | Service card | Filter replacement/maintenance work |
| `service-van.png` | Service imagery | Rural service team van |
| `purifier-product.png` | Product / filter card | RO purifier product photo |

---

## 🚀 How to Run

### Option 1: Direct Browser (Simplest)
1. Download or clone the project folder
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. All pages work via relative paths — no server required!

### Option 2: Live Server (Recommended for Development)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension
3. Right-click `index.html` → **"Open with Live Server"**

### Option 3: Python HTTP Server
```bash
cd "empathy water purifier"
python -m http.server 8000
# Open http://localhost:8000
```

---

## 🔐 Authentication Flow

| Step | Action |
|------|--------|
| 1 | Visit `register.html` and fill in Name, Email, Phone, Password |
| 2 | User is saved to `localStorage` as `ewp_users[]` |
| 3 | Auto-redirected to `dashboard.html` |
| 4 | On returning visits, use `login.html` with same email/password |
| 5 | Dashboard reads current user from `ewp_current_user` in localStorage |
| 6 | Logout clears `ewp_current_user` and returns to homepage |

> ⚠️ **Note:** This uses `localStorage` for demo purposes only. In a production app, use a secure backend with hashed passwords (bcrypt), JWT tokens, and HTTPS.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Color | `#0a84c8` (Blue) |
| Accent Color | `#00c9d6` (Aqua) |
| Background | `#f0f8ff` (Off-White) |
| Heading Font | Outfit (Google Fonts) |
| Body Font | Inter (Google Fonts) |
| Border Radius | 8px / 16px / 24px |
| Transitions | `0.3s cubic-bezier(0.4, 0, 0.2, 1)` |

---

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📄 License

This project was built for educational and demonstration purposes. Free to use and modify for non-commercial projects.

---

**Made with 💙 for Rural India — by the Empathy Water Purifier Team**
