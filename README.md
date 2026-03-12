# 🐾 PetCare — Multi-Vendor Pet Marketplace

> An Indian multi-vendor marketplace connecting pet parents with verified vendors for food, healthcare, grooming, toys, and veterinary services.

[![Java](https://img.shields.io/badge/Java-21-orange?logo=java)](backend/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4-brightgreen?logo=spring)](backend/)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](frontend/)
[![Vite](https://img.shields.io/badge/Vite-Latest-purple?logo=vite)](frontend/)

---

## 📁 Repository Structure

```
pet-multi-vendor-management/
├── backend/          ← Spring Boot REST API (Java 21)
├── frontend/         ← React 18 + Vite Web Application
└── README.md
```

---

## 🔧 Tech Stack

### Backend — `backend/`

| Technology | Purpose |
|---|---|
| Java 21 | Programming Language |
| Spring Boot 3.4 | Application Framework |
| Spring Data JPA + Hibernate | ORM / Database |
| H2 Database | In-Memory DB (Development) |
| Spring Security + JWT | Authentication |
| Lombok | Boilerplate Reduction |
| Springdoc OpenAPI (Swagger) | API Documentation |
| Maven | Build Tool |

### Frontend — `frontend/`

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| React Router v6 | Client-Side Routing |
| Lucide React | Icons |
| Vanilla CSS | Custom Styling |
| Context API | State Management |

---

## ⚙️ Local Setup & Run

### Prerequisites
- **Java 21+** and **Maven 3.8+**
- **Node.js 18+** and **npm 9+**

---

### 🚀 Backend

```bash
cd backend
./mvnw spring-boot:run
```
> Runs on **http://localhost:8080**

Build a production JAR:
```bash
./mvnw clean package -DskipTests
java -jar target/backend-*.jar
```

---

### 🌐 Frontend

```bash
cd frontend
npm install
npm run dev
```
> Runs on **http://localhost:5173**

Build for production:
```bash
npm run build
```

---

## 🔗 Access Links (Local)

| Resource | URL |
|---|---|
| 🌐 Web App | http://localhost:5173 |
| 🔐 Login | http://localhost:5173/login |
| 📝 Sign Up | http://localhost:5173/signup |
| 🔧 Backend API | http://localhost:8080 |
| 📚 Swagger UI | http://localhost:8080/swagger-ui.html |
| 📄 OpenAPI JSON | http://localhost:8080/v3/api-docs |
| 🗄️ H2 DB Console | http://localhost:8080/h2-console |

---

## ✨ Key Features

### 🌐 Web Application
- Transparent scroll-animated header with location selector
- "Shop by Pet" section — Dogs, Cats, Birds, Small Pets, Aquatic (circle images)
- "Top Brands" — live from backend DB (Purina, Royal Canin, Pedigree, etc.)
- Services grid — Veterinary Nutrition, Telehealth, Grooming, Training & more
- Vendor self-onboarding from Signup (Account Type dropdown)
- **Sweeny AI** — floating AI chatbot (bottom-right) with 23+ FAQ topics
- Footer with map, address, and social icons
- Mobile-responsive layout

### 🔧 Backend API (19+ Endpoints)
- JWT-based user auth (Customer / Vendor / Admin roles)
- Products API with pet-category & product-category filters
- Brands API with logo support
- Pet Profile management with image upload
- Media Management — upload & serve images (configurable storage)
- Orders, Invoice PDF generation, and Notifications

---

## 👥 User Roles

| Role | Access |
|---|---|
| `CUSTOMER` | Browse, purchase, manage pets |
| `VENDOR` | List products, manage store |
| `ADMIN` | Full platform access |

---

## 📂 More Details

- [Backend README](backend/README.md) — Full API reference, DB setup, endpoints
- [Frontend README](frontend/README.md) — Component structure, routes, features

---

*© 2026 PetCare Platform. All rights reserved.*
