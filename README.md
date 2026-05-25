# 🏢 Society Complaint Management System

A premium, highly interactive, and responsive web application designed for residential societies. It enables residents to report, track, and manage maintenance, electrical, security, and cleaning issues in real-time, while providing administrators with a secure console to oversee and resolve complaints.

---

## ✨ Features

### 📊 Real-Time Metrics Dashboard
*   Instantly tracks **Total, Open, In Progress, and Resolved** complaints.
*   Elegant welcoming hero panel with quick action links.

### 📝 Resident Portal
*   Submit detailed complaints with a Title, Category (Water, Electricity, Security, Cleaning), detailed description, and priority level (Low, Medium, High).
*   Dynamic, sorted dashboard table displaying submitted issues with status and priority badges.

### 🛡️ Secure Admin Panel
*   **Credentials Check**: Password protected via a premium glassmorphic verification gate (`admin123`).
*   **Management Controls**: Assign specialized staff, add progress remarks, update resolution status, or delete complaints.
*   **Tab Isolation**: Utilizes `sessionStorage` to isolate admin authorization to active browser sessions.

---

## 🎨 Design Aesthetics
*   Curated sleek dark mode theme with custom neon-glow accents.
*   Glassmorphic dashboard metric cards and modal overlays.
*   Smooth interface transitions and responsive layouts for mobile, tablet, and desktop views.
*   Custom real-time Toast notifications for interactive state updates.

---

## 🛠️ Technology Stack
*   **Frontend**: Semantic HTML5, Vanilla JavaScript (ES6+), FontAwesome Icons.
*   **Styling**: Custom CSS3 variables, transitions, and animations.
*   **Database**: Browser `localStorage` for cross-page persistence, `sessionStorage` for temporary auth states.

---

## 🚀 How to Run Locally

### Option A: Open Directly
Simply double-click the **`index.html`** file in any modern web browser to open the application instantly.

### Option B: Local Development Server
For the best experience, run a local development server in the root directory:
```bash
npx serve
```
Then navigate to **`http://localhost:3000`** in your browser.

---

## 🔐 Credentials
*   **Admin Console Password**: `admin123`
