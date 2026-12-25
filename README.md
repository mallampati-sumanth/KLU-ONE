# 🎓 KLU ONE  -- Appliaction for students

> 🚀 *One Platform. Everything KLU Students Need.*

![Made for Students](https://img.shields.io/badge/Users-10K%2B-success?style=for-the-badge)
![SEO Reach](https://img.shields.io/badge/Impressions-400K%2B-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![Open Source](https://img.shields.io/badge/Open%20for-Collaboration-orange?style=for-the-badge)

---

## 🌟 **Overview**

**KLU ONE** is a **real-world, production-level web platform** built to simplify everyday student life at **KL University**.

💡 Instead of juggling multiple portals and manual work, students get **everything in one place** — fast, simple, and efficient.

---

## 📊 **🔥 Real Impact (Not Just a Project)**

- 👨‍🎓 **10,000+ Students Using KLU ONE**
- 🌐 **400,000+ SEO Impressions**
- 📈 Growing adoption across campus
- 💼 Solving real student problems daily

> ⚡ This project demonstrates **real-world scalability, usability, and impact** — something recruiters value.

---

## 🚀 **✨ Features**

### 🍽️ Hostel Mess Menu  
✔ Daily updated menus  
✔ Covers all major hostels  
✔ Easy access for students  

---

### 📅 Attendance Calculator  
✔ Track lectures, tutorials & labs  
✔ Plan attendance smartly  
✔ Avoid shortages  

---

### 🎓 SGPA Calculator  
✔ Fast & accurate  
✔ Credit-based system  
✔ Instant results  

---

### 🎯 CGPA Calculator  
✔ Multi-semester tracking  
✔ Clear academic insights  

---

### 🗺️ Campus Navigation  
✔ Interactive college map  
✔ Find buildings easily  

---

### 🚌 Transport Bus Timings  
✔ Updated schedules  
✔ Hassle-free commuting  

---

### 🏢 Faculty Cabin Finder  
✔ Quick faculty lookup  
✔ Saves time on campus  

---

### 🔔 Real-Time Updates  
✔ Announcements  
✔ Important notifications  

---

### 🔒 Authentication System  
✔ Secure login/signup  
✔ Personalized experience  

---

## 🛠️ **💻 Tech Stack**

### 🎨 Frontend
- HTML  
- CSS  
- JavaScript  
- Tailwind CSS  
- Font Awesome  

### ⚙️ Backend
- MySQL (Realtime Database)

---

## ⚡ **Quick Start**

```bash
# Clone the repo
git clone https://github.com/username/KLU-ONE.git

# Navigate into project
cd KLU-ONE

# Run locally
Open index.html in your browser
```

## Project Structure

```text
index.html          Home dashboard
pages/              Mess, cabin, calculator, transport, map, holidays, and login pages
css/                Shared and page-specific stylesheets
js/                 Shared and page-specific scripts
assets/images/      Logos and image assets
assets/downloads/   Android APK downloads
data/               Dynamic JSON data (data/updates.json feeds "Latest updates" on the home page)
admin/              Decap CMS configuration
sw.js               Progressive web app service worker (network-first for pages/CSS/JS, cache-first for images)
```

### Styles

| File | Purpose |
| --- | --- |
| `css/styles.css` | Design system: colour, spacing, radius, shadow and type tokens; base elements; buttons, chips, inputs, badges, empty states; optional `body.dark-theme` tokens |
| `css/navbar.css` | App shell shared by every page: sticky header, desktop nav, mobile drawer, mobile bottom navigation, footer |
| `css/home.css`, `mess.css`, `cabin.css`, `calculator.css`, `holidays.css`, `map.css`, `transport.css`, `login.css` | Page-specific layout |

### Scripts

| File | Purpose |
| --- | --- |
| `js/navbar.js` | Drawer menu (focus handling, Escape to close), header scroll state, active links, APK download feedback + analytics |
| `js/security.js` | Existing devtools/shortcut restrictions (loaded on every page) |
| `js/home.js` | Hero slider, updates feed, service worker registration |
| `js/mess.js` | Hostel menu data, optional menu API fallback, day/meal selection |
| `js/cabin.js` | Faculty/HOD data, HOD/faculty/quick search, department browse, recent searches |
| `js/calculator.js` | LTPS attendance, SGPA (add/remove subjects), CGPA, CGPA-to-%, ERP paste parser, attendance planner |
| `js/transport.js` | Shift/route/stop data, filters, stop search, route timeline |
| `js/holidays.js` | Upcoming/past status, next holiday, search and filters |
| `js/map.js` | Map categories, directions, "from my location" |
| `js/login.js` | Sign in / create account forms |

### Layout breakpoints

- **< 769px:** mobile layout with bottom navigation (Home, Mess, Cabin, Calculator, Map) and the menu drawer
- **769–1099px:** tablet layout, menu drawer, multi-column content
- **≥ 1100px:** full desktop navigation; content centred in a 1240px container

Every page shares the same header, drawer, bottom navigation and footer markup. When you add a page, copy that shell from an existing page and set `data-page` on `<body>` and `aria-current="page"` on the matching links.
