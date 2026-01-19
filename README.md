# Secure Notes – Fullstack Application

A full‑stack **secure notes application** built with **Spring Boot**, **React**, **MySQL**, and **Docker**. The project demonstrates modern backend security practices, environment‑based configuration, and containerized deployment suitable for both local development and cloud environments.

---

## 🚀 Features

* 🔐 JWT‑based authentication & authorization
* 📝 Create, read, update, delete secure notes
* 🌐 RESTful API with Spring Boot
* ⚛️ React frontend (served via Nginx in Docker)
* 🐬 MySQL database with persistent volumes
* 🐳 Fully Dockerized (frontend, backend, database)
* 🔑 Secrets managed via environment variables (no leaks)

---

## 🧱 Tech Stack

**Backend**

* Java 17+
* Spring Boot
* Spring Security
* JWT Authentication
* JPA / Hibernate

**Frontend**

* React
* Nginx (Docker image)

**Database**

* MySQL 8.0

**DevOps**

* Docker & Docker Compose
* Environment‑based configuration (.env)

---

## 📂 Project Structure

```
secure-notes/
│── docker-compose.yml
│── .env.example
│── notes-Backend/
│   └── Dockerfile
│── my-notes-Frontend/
│   └── Dockerfile
│── Screenshots/
│── README.md
```

---

## 🔐 Security Design

* **No secrets are committed to GitHub**
* All sensitive values (DB credentials, JWT secret) are injected via environment variables
* `.env` is ignored by Git and used only locally
* `.env.example` documents required variables safely

---

## 🛠️ Setup & Run (Local)

### 1️⃣ Prerequisites

* Docker Desktop
* Git

### 2️⃣ Clone the Repository

```bash
git clone https://github.com/Mohamed-Abdur-R/secure-notes-fullstack.git
cd secure-notes-fullstack
```

### 3️⃣ Create `.env` file

```bash
cp .env.example .env
```

Fill in your own values inside `.env`.

### 4️⃣ Run with Docker Compose

```bash
docker compose up --build
```

---

## 🌐 Access the Application

| Service     | URL                                            |
| ----------- | ---------------------------------------------- |
| Frontend    | [http://localhost:3000](http://localhost:3000) |
| Backend API | [http://localhost:8080](http://localhost:8080) |
| MySQL       | localhost:3307                                 |

---

## 📸 Screenshots

Screenshots are available in the `Screenshots/` directory:

* Login Page
* Register Page
* Notes Dashboard
* Create / Edit Note

(Add screenshots here as PNG/JPG files.)

---

## 🧪 Development Notes

* Backend waits for MySQL using Docker healthchecks
* Spring Boot reads env variables automatically
* Frontend is built once and served via Nginx

---

## 📦 Deployment Ready

This project structure is compatible with:

* AWS EC2 / ECS
* Azure App Service
* DigitalOcean Droplets
* Any Docker‑based hosting

---

## 👤 Author

**Mohamed Abdur Rahman**

* GitHub: [https://github.com/Mohamed-Abdur-R](https://github.com/Mohamed-Abdur-R)

---

## 📄 License

This project is open‑source and available for learning and portfolio use.
