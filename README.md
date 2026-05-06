# 🏆 Wall of Fame --- Vodacom Employee of the Month (Frontend)

Frontend application for managing Vodacom's Employee of the Month
process.\
Built with modern React and Next.js, it provides an intuitive UI for
nominations, voting, and results visualization.

------------------------------------------------------------------------

## ⚙️ Tech Stack

-   Next.js 14
-   React 18
-   Tailwind CSS
-   Axios

------------------------------------------------------------------------

## 🎯 Features

### 🔐 Authentication

-   Login page with email & password
-   JWT-based session handling
-   Protected routes
-   User context for global state

------------------------------------------------------------------------

### 🏠 Dashboard

-   Overview of current phase (Nomination, Election, Results)
-   Dynamic UI based on user role (HOD, HRBP, HR Admin)
-   Monthly cycle banner

------------------------------------------------------------------------

### 📝 Nomination (HOD)

-   Submit nomination form
-   Add comments across 3 categories:
    -   Earn Customer Loyalty
    -   Experiment & Learn Fast
    -   Get it Done Together
-   View nomination history

------------------------------------------------------------------------

### 🗳️ Voting (HOD)

-   View nominees in department
-   Read all comments
-   Vote for best employee
-   View voting history

------------------------------------------------------------------------

### 📊 Results

-   View results by department
-   Display winner(s)
-   HRBP can resolve ties (ex aequo)
-   HR Admin can view global results

------------------------------------------------------------------------

### 🧑‍💼 Admin Features

-   View all nominations with filters
-   View all election results
-   Export data (via backend API)

------------------------------------------------------------------------

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+

### Installation

``` bash
cd frontend
npm install
```

### Run the App

``` bash
npm run dev
```

App runs on:

    http://localhost:3000

------------------------------------------------------------------------

## 🏗️ Project Structure

    frontend/
    ├── pages/
    │   ├── index.js
    │   ├── login.js
    │   ├── dashboard.js
    │   ├── nominate.js
    │   ├── nominations.js
    │   ├── vote.js
    │   ├── elections.js
    │   ├── results.js
    │   ├── exaequo.js
    │   └── admin/
    │       ├── nominations.js
    │       ├── results.js
    │       └── export.js
    │
    ├── components/
    │   ├── Layout.js
    │   └── WindowBanner.js
    │
    ├── lib/
    │   ├── api.js
    │   └── auth.js
    │
    └── styles/
        └── globals.css

------------------------------------------------------------------------

## 🔌 API Integration

The frontend communicates with the backend via Axios.

-   Base URL: `http://localhost:4000/api`
-   Handles authentication via JWT tokens
-   Centralized API calls in `lib/api.js`

------------------------------------------------------------------------

## 🔒 Roles & UI Behavior

  Role       UI Access
  ---------- -----------------------------
  HOD        Nomination, Voting, Results
  HRBP       Results + Tie Resolution
  HR Admin   Full dashboard + exports

------------------------------------------------------------------------

## ⚠️ Development Notes

-   UI adapts based on:
    -   User role
    -   Current date (phase)
-   Ensure backend is running before starting frontend
-   JWT token is stored client-side (context/local storage)

------------------------------------------------------------------------

## 📦 Suggested Improvements

-   Add UI animations (Framer Motion)
-   Improve responsiveness (mobile-first)
-   Add charts for results (Recharts)
-   Add dark mode
-   Improve form validation (React Hook Form + Zod)

------------------------------------------------------------------------

## 📌 Summary

This frontend provides: - A clean and dynamic UI for Employee of the
Month workflows - Role-based access and views - Full integration with
backend APIs
