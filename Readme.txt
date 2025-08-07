# UCP Club & Society Management System

This is a backend web application built using **Node.js**, **Express.js**, and **MongoDB**, designed to manage clubs and societies at UCP. It includes user registration, login with JWT authentication, event creation, and role-based access control for organizers and members.

---

## 📌 Features

- 🔐 User authentication using JWT
- 🔄 Password hashing with bcrypt
- 🧑‍💼 Role-based access control (member vs organizer)
- 🗓️ CRUD operations for managing events
- 🍪 JWT token stored in HTTP-only cookies
- ✅ Protected and authorized API endpoints

---

## ⚙️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB** with **Mongoose**
- **JWT (jsonwebtoken)**
- **bcrypt**
- **dotenv**
- **cookie-parser**
- **Postman** (for API testing)

---

## 📁 Project Structure

ucp-club-system/
├── controllers/ # Controller logic for users and events
├── middleware/ # Middleware for JWT auth and role check
├── models/ # Mongoose schemas
├── routes/ # Express route files
├── .env # Environment variables
├── server.js # Main application entry point
└── README.md # Project documentation



---

## 🧪 API Endpoints

### 🔹 Users

| Method | Endpoint           | Description                     | Auth |
|--------|--------------------|----------------------------------|------|
| POST   | `/users/register`  | Register new user (member/org)  | ❌   |
| POST   | `/users/login`     | Login user, get JWT token       | ❌   |
| GET    | `/users/profile`   | Get logged-in user's profile    | ✅   |

---

### 🔹 Events

| Method | Endpoint            | Description                        | Role      |
|--------|---------------------|------------------------------------|-----------|
| POST   | `/events`           | Create new event                   | Organizer |
| GET    | `/events`           | View all events                    | All       |
| GET    | `/events/:id`       | View a specific event              | All       |
| PUT    | `/events/:id`       | Update an event (own only)         | Organizer |
| DELETE | `/events/:id`       | Delete an event (own only)         | Organizer |

---

## 📦 How to Run

### 1. Clone the repo:
```bash
git clone <repo-url>
cd ucp-club-system
2. Install dependencies:
bash
Copy
Edit
npm install
3. Set up .env file:
env

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ucp_club_system
JWT_SECRET=yourSuperSecretKey
4. Start the server:

npm run dev
🧪 Testing with Postman
Import the provided Postman Collection

Register and login users

Copy JWT token and test protected routes

Create, update, delete events as organizer

View events as member

📸 Include screenshots of all successful operations:

Register, Login, Profile

Event Create, Get, Update, Delete

