# 📊 Admin Dashboard

A modern, fully responsive **admin dashboard** built with React, Tailwind CSS and Vite.
Manage products, users, support tickets and comments from one clean interface — in light or dark theme.

🌐 Demo: [Admin Dashboard](https://itstonywhite.github.io/Admin-Dashboard/)

![Dashboard Demo](./demo/Dashboard.png)

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-8-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-3-22B5BF?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?style=flat-square&logo=eslint&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=flat-square&logo=npm&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_→_4K-success?style=flat-square)

</div>

---

## ✨ Features

### Dashboard

- Summary cards with live counts (products, users, tickets, admins)
- Bar chart overview built with **Recharts** (adapts labels on small screens)
- Latest products table, plus a quick overview of recent products and users

### Products

- Switch between **table** and **grid** layouts
- Create, edit, delete and publish / unpublish products
- Search by title and advanced filters: sort order, out-of-stock only, visibility, price range

### Users

- Create, edit and delete users with a role (User, Admin, Support)
- Form validation with **Zod** (English full name, username rules, e-mail, US / international / Iranian phone numbers) and toast error messages

### Tickets

- Ticket list with search, status filter (answered / pending) and sorting by last activity
- **Chat room** for each ticket: send replies, seen / sent indicators, auto-growing input
  (`Enter` sends, `Shift + Enter` adds a new line on desktop)

### Comments

- Moderate comments: publish, hide or delete from a management modal
- Search by product and filter by status

### General

- 🔎 Global page search in the top bar (`Ctrl / ⌘ + K`) with keyboard navigation
- 🌗 **Light / dark theme** toggle, saved in `localStorage` through a small `useLocalStorage` hook
- 📱 **Fully responsive**: off-canvas sidebar on small screens, tables turn into cards on phones and tablets, tuned for large monitors
- 🔔 Toast notifications with `react-hot-toast`
- ♿ Accessible basics: labelled controls, `aria-*` attributes, modal closes with `Esc`

### Dark Mode 🌗

![Dashboard Dark Demo](./demo/Dashboard-dark.png)

---

## 🧰 Tech Stack

| Area          | Tools                                        |
| ------------- | -------------------------------------------- |
| UI library    | React 19                                     |
| Build tool    | Vite 8                                       |
| Styling       | Tailwind CSS 4 (`@tailwindcss/vite`), `clsx` |
| Routing       | React Router 8                               |
| Charts        | Recharts 3                                   |
| Validation    | Zod 4                                        |
| Notifications | react-hot-toast                              |
| Icons         | react-icons                                  |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/itstonywhite/Admin-Dashboard.git
cd Admin-Dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the URL printed in the terminal (http://localhost:3000/Admin-Dashboard/).

### Available Scripts

| Command           | Description                                     |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Start the development server with hot reload    |
| `npm run build`   | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally            |
| `npm run lint`    | Run ESLint on the whole project                 |

---

## 📁 Project Structure

```text
.
├── public/
│   ├── fonts/            # Inter font files (InterVariable.woff2)
│   └── images/           # Logo and placeholder images
└── src/
    ├── app/              # App component and router configuration
    ├── components/
    │   ├── common/       # Reusable UI: Modal, Table, Pagination, ToggleSwitch...
    │   └── layouts/      # DashboardLayout
    ├── data/             # Mock data (products, users, tickets, comments, menus)
    ├── features/         # Feature-based modules (Sidebar, Topbar, charts, views...)
    ├── hooks/            # Custom hooks: useLocalStorage, useTitle
    ├── pages/            # Route pages (Home, Products, Users, Tickets, Comments...)
    ├── styles/           # Global CSS, theme tokens and font faces
    ├── utils/            # Helper functions
    └── validators/       # Zod schemas
```

---

## ⚠️ Notes & Limitations

- The project uses **mock data** from `src/data`. There is no backend, and changes
  (create, edit, delete) live only in component state, so they reset on refresh.
- Each page keeps its own state, so changes made on one page are not reflected on the dashboard statistics.

---

<div align="center">

Made with ❤️ by [Tony White](https://github.com/itstonywhite)

</div>
