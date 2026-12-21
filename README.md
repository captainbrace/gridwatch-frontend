# GridWatch GH — Frontend

**CS3139 Web Technologies Final Project — Frontend Documentation, AI Accountability Log & Personal Reflection**  
**Author:** Ethan Kweku Andoh (`10012400017`)  
**Institution:** Academic City University  

---

## 1. Project Overview

This repository contains the **frontend** of **GridWatch GH**, a community power-outage reporting, tracking, and backup-power planning web application built for Ghana. Using static HTML, CSS, and Vanilla JavaScript, the frontend communicates with the hosted Node.js/Express REST API to let users report and confirm outages, search and view area summaries, manage their household backup profile, and moderate platform activity as admins.

### Pages & Structure

* **`index.html` (Outage Feed):** Displays all community outage reports in a responsive 2-column vertical grid (collapsing to 1 column on mobile), with live search and city/suburb/status filtering.
* **`area-summary.html` (Area Summary):** Shows the total number of outages reported for a selected area, the count of outage types/statuses, and only the reports matching that area.
* **`login.html` (Authentication):** Centered Sign In / Create Account card with a password visibility toggle. The navbar displays only the GridWatch GH logo and branding on this page.
* **`profile.html` (Profile & Regional History):** Pre-fills the user's saved account details, allows updating their default area and backup power setup, and displays past outages for their region.
* **`guides.html` (Backup Power Planner & Guides):** Interactive wattage/outage-hours calculator for estimating load (W), capacity (Wh), and 12V battery size (Ah), alongside safety and energy guides.
* **`admin.html` (Admin Moderation Dashboard):** Role-protected dashboard showing metrics, top affected suburbs, and expand/collapse toggles (defaulting to the 5 most recent records) for moderating outages and managing users (promote to admin or cascade-delete standard users).
* **`javacontrol/` (Shared Scripts):** Centralized frontend logic (`config.js`, `api.js`, `auth.js`, `feed.js`, `admin.js`) including the `apiFetch` helper and the responsive navbar with a mobile burger menu.
* **`css/styles.css`:** Responsive styling for desktop and mobile layouts, including the 2-column feed, tables, and high-contrast burger menu.

---

## 2. Live Deployment & API

| Service | Platform | URL |
| :--- | :--- | :--- |
| **Frontend (Live App)** | GitHub Pages | https://captainbrace.github.io/gridwatch-frontend/ |
| **Backend API Base URL** | Render | `https://gridwatch-backend-el72.onrender.com/api` |

---

## 3. Demo Accounts

Use these accounts on the Sign In page to test standard user and admin views:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Standard User** | `kwame@example.com` | `password123` |
| **Admin** | `testuser2@gridwatchgh.com` | `password123` |

---

## 4. Frontend Feature Checklist

| Feature | Status |
| :--- | :---: |
| Responsive layout across desktop and mobile screens | ✅ |
| Mobile burger menu in the shared navigation bar | ✅ |
| Minimal navbar on `login.html` (logo & brand name only) | ✅ |
| Sign In / Register flow with password visibility toggle | ✅ |
| Community Outage Feed displaying all reports initially in 2 vertical columns | ✅ |
| Live client-side search + City, Suburb & Status filters | ✅ |
| Area Summary page showing total outages, outage types, and area-only reports | ✅ |
| Profile page pre-populated with user data and regional outage history | ✅ |
| Admin dashboard defaulting to 5 most recent users/outages with Expand/Hide All toggles | ✅ |
| Admin controls to upgrade users to Admin and delete normal users (cascading their inputs) | ✅ |
| Centralized API configuration (`javacontrol/config.js` & `javacontrol/api.js`) | ✅ |

---

## 5. Run Locally

1. Clone or open the `GRIDwatch-frontend` folder in **VS Code**.
2. Open `javacontrol/config.js` and set the API base URL:
   * **Local backend:** `http://localhost:5000/api`
   * **Hosted backend:** `https://gridwatch-backend-el72.onrender.com/api`
3. Ensure every HTML page loads scripts in order:
   1. `javacontrol/config.js`
   2. `javacontrol/api.js`
   3. `javacontrol/auth.js`
   4. Page-specific script (e.g., `javacontrol/feed.js`, `javacontrol/admin.js`)
4. Right-click `index.html` and select **Open with Live Server** (e.g., `http://127.0.0.1:5500`).

---

## 6. AI Accountability & Attribution Log

| AI Tool Used | Tasks Assisted With | What I Modified / Verified Myself |
| :--- | :--- | :--- |
| **Gemini** | Restructuring HTML pages for responsiveness, burger menu navigation, 2-column feed layout, and the Area Summary page | Integrated the updated HTML/CSS/JS into my repo and tested across desktop and mobile viewports |
| **Gemini** | Debugging script path mismatches (`js/` vs. `javacontrol/`), `/api` route prefix 404s, and admin UI expand/collapse toggles | Updated `javacontrol/config.js`, pushed changes to GitHub Pages, and verified all requests in browser DevTools |
| **Gemini** | Drafting this frontend `README.md` | Reviewed and verified all URLs, filenames, demo credentials, and feature details |

---

## 7. Personal Reflection

Building the frontend for GridWatch GH taught me how much small structural details affect whether an app actually works for users. One of the biggest lessons was keeping shared assets consistent across pages—for example, `profile.html` initially failed to render the top navigation banner simply because it pointed to `js/` instead of the `javacontrol/` folder used by the rest of the site. Similarly, deploying to GitHub Pages surfaced a 404 error until I made sure `javacontrol/config.js` included the `/api` prefix matching the mounted Express routes on Render.

On the UI side, improving usability meant thinking beyond just displaying data: turning the outage feed into a 2-column grid made better use of desktop space while collapsing cleanly on smaller screens, adding a visible burger menu made mobile navigation practical, and keeping the admin tables scoped to the 5 most recent records with Expand/Hide All toggles prevented the moderation dashboard from becoming cluttered. Overall, connecting a static frontend to a live API helped me build confidence debugging in the browser console and designing interfaces that stay clean and functional across devices.
```[cite: 5]
