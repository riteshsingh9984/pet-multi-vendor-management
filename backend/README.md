# 🐾 PetCare Platform — Backend

> Spring Boot REST API backend for the PetCare multi-vendor pet marketplace (Indian Market)

---

## 📋 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Java | 21 | Programming Language |
| Spring Boot | 3.4.3 | Application Framework |
| Spring Data JPA | Latest | ORM / Database Access |
| Hibernate | 6.x | JPA Implementation |
| H2 Database | In-Memory | Development Database |
| Spring Security | Latest | Authentication & Authorization |
| JWT (JSON Web Token) | Latest | Stateless Auth Tokens |
| Lombok | Latest | Boilerplate Reduction |
| Springdoc OpenAPI | Latest | Swagger UI / API Documentation |
| Maven | 3.x | Build Tool |

---

## ⚙️ Prerequisites

Make sure the following are installed on your machine:

- **Java 21+** — [Download](https://www.oracle.com/java/technologies/downloads/)
- **Maven 3.8+** (or use the included `./mvnw` wrapper) — [Download](https://maven.apache.org/)

Verify installation:
```bash
java -version
mvn -version
```

---

## 🚀 Local Setup & Run

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd pet-management/backend
```

### 2. Run the application
Using Maven Wrapper (recommended):
```bash
./mvnw spring-boot:run
```

Or using Maven directly:
```bash
mvn spring-boot:run
```

The server starts on **http://localhost:8080**

### 3. Build (production JAR)
```bash
./mvnw clean package -DskipTests
java -jar target/backend-*.jar
```

---

## 🔗 Access Links (Local)

| Resource | URL |
|---|---|
| 🌐 API Base URL | http://localhost:8080 |
| 📚 Swagger UI (API Docs) | http://localhost:8080/swagger-ui.html |
| 📄 OpenAPI JSON | http://localhost:8080/v3/api-docs |
| 🗄️ H2 Database Console | http://localhost:8080/h2-console |

### H2 Database Console Login
| Field | Value |
|---|---|
| JDBC URL | `jdbc:h2:mem:petcaredb` |
| Username | `sa` |
| Password | *(leave empty)* |

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/petcare/backend/
│   │   │   ├── config/          # Security, CORS, DataSeeder
│   │   │   ├── controller/      # REST Controllers
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── BrandController.java
│   │   │   │   ├── InvoiceController.java
│   │   │   │   ├── MediaController.java
│   │   │   │   ├── NotificationController.java
│   │   │   │   ├── OrderController.java
│   │   │   │   ├── PetProfileController.java
│   │   │   │   └── ProductController.java
│   │   │   ├── model/           # JPA Entities
│   │   │   └── repository/      # Spring Data Repositories
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── uploads/                     # Uploaded media files
├── pom.xml
└── mvnw
```

---

## 🌐 Key API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register user (CUSTOMER / VENDOR) |
| POST | `/api/auth/login` | Authenticate and get JWT |
| GET | `/api/products` | List all products |
| GET | `/api/brands` | List all brands with logos |
| GET | `/api/pets/user/{userId}` | Get pets for a user |
| POST | `/api/media/upload` | Upload image (multipart) |
| GET | `/api/media/download/{fileName}` | Serve image |
| GET | `/api/orders/customer/{id}` | Get customer orders |
| GET | `/api/notifications/user/{id}` | Get user notifications |

> Full API documentation available at: **http://localhost:8080/swagger-ui.html**

---

## ⚙️ Configuration

Key settings in `src/main/resources/application.properties`:

```properties
server.port=8080
spring.datasource.url=jdbc:h2:mem:petcaredb
spring.jpa.hibernate.ddl-auto=update
media.upload.dir=uploads
springdoc.swagger-ui.path=/swagger-ui.html
```

---

## 👥 User Roles

| Role | Description |
|---|---|
| `CUSTOMER` | Pet parent — browse and purchase |
| `VENDOR` | Seller — list products and services |
| `ADMIN` | Platform admin — full access |

---

## 📝 License

Private & Confidential — PetCare Platform © 2026
