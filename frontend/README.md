# 🐾 PetCare Platform — Frontend

> React web application for the PetCare multi-vendor pet marketplace (Indian Market)

---

## 📋 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI Framework |
| Vite | Latest | Build Tool & Dev Server |
| React Router DOM | v6 | Client-Side Routing |
| Lucide React | Latest | Icon Library |
| Vanilla CSS | — | Custom Styling |
| Context API | Built-in | State Management (Auth, Toast) |

---

## ⚙️ Prerequisites

Make sure the following are installed:

- **Node.js 18+** — [Download](https://nodejs.org/)
- **npm 9+** (comes with Node.js)

Verify installation:
```bash
node -v
npm -v
```

---

## 🚀 Local Setup & Run

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd pet-management/frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

The app opens on **http://localhost:5173**

> ⚠️ The backend must be running on `http://localhost:8080` for API calls to work.

### 4. Build for production
```bash
npm run build
```

Output is placed in the `dist/` folder.

### 5. Preview production build
```bash
npm run preview
```

---

## 🔗 Access Links (Local)

| Resource | URL |
|---|---|
| 🌐 Web Application | http://localhost:5173 |
| 🏠 Landing Page | http://localhost:5173/ |
| 🔐 Login | http://localhost:5173/login |
| 📝 Sign Up | http://localhost:5173/signup |
| 🔧 Backend API | http://localhost:8080 |
| 📚 API Docs (Swagger) | http://localhost:8080/swagger-ui.html |

---

## 📁 Project Structure

```
frontend/
├── public/
├── src/
│   ├── assets/
│   │   └── hero-bg.png          # Hero banner image
│   ├── components/
│   │   └── SweenyAI.jsx         # AI Chat Assistant
│   ├── context/
│   │   ├── AuthContext.jsx      # Authentication state
│   │   └── ToastContext.jsx     # Toast notifications
│   ├── pages/
│   │   ├── Login.jsx            # Login page
│   │   └── Signup.jsx           # Signup + Vendor onboarding
│   ├── App.jsx                  # Root app + all routes
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## ✨ Key Features

- 🎨 Transparent scroll-animated header
- 📍 Location selector (city / pincode) in header
- 🔔 Notification bell with unread badge (authenticated users only)
- 🐶 "Shop by Pet" section — Dogs, Cats, Birds, Small Pets, Aquatic
- 🏷️ "Top Brands" grid — fetched live from backend database
- 🛠️ 3-column Services grid with icons and descriptions
- 📦 Featured Products with pet/product category badges
- 🏢 Vendor onboarding via Signup dropdown
- 🤖 **Sweeny AI** — floating AI chat assistant (bottom-right)
- 📱 Fully mobile-responsive layout

---

## 🌐 Backend API Base URL

The frontend connects to the backend at:
```
http://localhost:8080
```

To change the backend URL, search for `localhost:8080` in `src/App.jsx` and replace with your server address.

---

## 🤖 Sweeny AI Chatbot

Sweeny AI is a floating chat assistant available on all pages. It:
- Answers 23+ platform-specific FAQs
- Handles general questions and pet-care queries
- Provides quick reply chips for common actions
- Located at: `src/components/SweenyAI.jsx`

---

## 📝 License

Private & Confidential — PetCare Platform © 2026
