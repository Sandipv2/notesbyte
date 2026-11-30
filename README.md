# Notesbyte 📝

> **Create. Share. Organise.** — A full-stack, responsive note-taking application designed for capturing, organizing, and sharing thoughts seamlessly in a modern dark-themed interface.

🔗 **Live Deployment:** [https://notesbyte.sandipvarma.dev](https://notesbyte.sandipvarma.dev) (Hosted on AWS)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Folder Structure](#-folder-structure)
- [API Reference](#-api-reference)
  - [Auth Endpoints](#auth-endpoints)
  - [Notes Endpoints](#notes-endpoints)
- [Environment Variables](#-environment-variables)
- [Installation & Local Setup](#-installation--local-setup)
- [Deployment](#-deployment)
- [License](#-license)

---

## 🌟 Overview

**Notesbyte** is a production-ready, full-stack MERN application that provides a centralized platform for creating, editing, and managing notes. It features secure user authentication with OTP email verification, fine-grained note visibility (Public vs. Private), instant text search and status filtering, Cloudinary-powered image attachments, and seamless one-click link sharing.

---

## ✨ Key Features

### 🔐 Authentication & Account Management
- **User Registration & Login:** Password hashing with `bcryptjs` and session management via secure `httpOnly` JWT cookies.
- **Email Verification (OTP):** Automated 6-digit OTP verification upon signup powered by **Brevo** transactional emails.
- **OTP Resend:** Resend verification codes with integrated expiration timers.
- **Password Reset Flow:** Request reset links via email, secure token verification, and password updates with email confirmation.
- **User Settings & Profile:** Inspect profile info including Username, Email, Verification Status, Creation Date, and Last Login timestamp.
- **Account Deletion (Cascade Cleanup):** Delete user account with automatic removal of all associated notes and their Cloudinary media assets.

### 📝 Note Management
- **Full CRUD Support:** Create, read, edit, and delete notes with responsive design and instant updates.
- **Image Attachments:** Upload cover images streamed directly to **Cloudinary** CDN with automatic storage optimization.
- **Image Updating & Removal:** Easily change cover images or flag them for removal during note edits.
- **Privacy Controls:** 
  - **Private:** Visible exclusively to the note creator.
  - **Public:** Accessible via direct URL to anyone, even unauthenticated guests.
- **Search & Filter:** Instant client-side search by title/description and filtering by `All`, `Public`, or `Private`.
- **One-Click Sharing:** Copy note links to clipboard with toast notification feedback or trigger native mobile Web Share sheets.
- **In-Place Editing:** Smooth in-line editing experience for titles, descriptions, images, and privacy states.

---

## 🛠 Tech Stack

### Frontend
- **Framework:** [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** [React Router v7](https://reactrouter.com/) (Declarative nested routing, protected routes, and redirects)
- **State Management:** [Zustand v5](https://zustand.docs.pmnd.rs/) (Lightweight store for auth and notes)
- **Form Handling:** [React Hook Form](https://react-hook-form.com/)
- **Notifications:** [React Hot Toast](https://react-hot-toast.com/)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **Linter:** [Oxlint](https://oxc-project.github.io/)

### Backend
- **Runtime:** [Node.js](https://nodejs.org/) (ES Modules)
- **Server Framework:** [Express.js v5](https://expressjs.com/)
- **Database & ODM:** [MongoDB](https://www.mongodb.com/) with [Mongoose v9](https://mongoosejs.com/)
- **Cloud Media Storage:** [Cloudinary v2](https://cloudinary.com/) (Multipart upload stream with Multer)
- **Transactional Emails:** [Brevo (Sendinblue)](https://www.brevo.com/) REST API
- **Authentication:** `jsonwebtoken` (JWT) & `cookie-parser`
- **Security:** `bcryptjs` (Password hashing), CORS configuration, and token verification middlewares

### Infrastructure & Hosting
- **Cloud Provider:** Amazon Web Services (AWS)
- **Live URL:** [https://notesbyte.sandipvarma.dev](https://notesbyte.sandipvarma.dev)

---

## 📡 API Reference

### Auth Endpoints (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/register` | Register a new user & send OTP email | No |
| `POST` | `/verify-email` | Verify email using 6-digit OTP | Yes (Token) |
| `POST` | `/resend-otp` | Request a fresh verification OTP | Yes (Token) |
| `POST` | `/login` | Authenticate user & issue JWT cookie | No |
| `POST` | `/logout` | Clear authentication cookie | No |
| `POST` | `/forgot-password` | Send password reset link to user email | No |
| `POST` | `/reset-password/:token` | Set new password with reset token | No |
| `GET` | `/check-auth` | Retrieve authenticated user profile | Yes (Token) |
| `DELETE` / `POST` | `/delete-account` | Delete account and cascade delete notes & images | Yes (Token) |

### Notes Endpoints (`/api/notes`)

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/` | Create a new note (supports image file) | Yes (Token) |
| `GET` | `/` | Fetch all notes for authenticated user | Yes (Token) |
| `GET` | `/:id` | Fetch single note (Public or Owner-only) | Optional |
| `PUT` | `/:id` | Update note details, image, or visibility | Yes (Owner) |
| `DELETE` | `/:id` | Delete note & remove Cloudinary media | Yes (Owner) |

---

## ⚙️ Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```env
MONGODB_URL=ur_mongo_url
DB_NAME=ur_db_name

BREVO_API_KEY=
SENDER_EMAIL=

JWT_SECRET=

NODE_ENV=
FRONTEND_URL=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

## 🚀 Installation & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) (v9.0.0 or higher)
- A running [MongoDB](https://www.mongodb.com/) instance or MongoDB Atlas cluster URI
- Free accounts for [Cloudinary](https://cloudinary.com/) and [Brevo](https://www.brevo.com/)

### 1. Clone the repository
```bash
git clone https://github.com/Sandipv2/notesbyte.git
cd notesbyte
```

### 2. Install dependencies
Install root/backend dependencies and frontend dependencies:
```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..
```

### 3. Configure environment variables
```bash
cp .env.example .env
# Open .env and insert your database credentials, JWT secret, Cloudinary keys, and Brevo API key
```

### 4. Run in Development Mode

Run the backend server:
```bash
npm run dev
```

In a separate terminal, start the frontend Vite development server:
```bash
cd frontend
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 📦 Deployment

### Production Build
The project is configured so that building the frontend produces static production assets into `frontend/dist`. In production mode, Express serves these static assets directly and routes client queries to `index.html`:

```bash
# Build frontend bundle
npm run build

# Start production server
npm start
```

### Hosting on AWS
The production instance is hosted on AWS with reverse-proxy and SSL certificate configuration:
- **Production URL:** [https://notesbyte.sandipvarma.dev](https://notesbyte.sandipvarma.dev)

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👥 Authors & Acknowledgements

Developed with ❤️ by **[Sandip Varma](https://github.com/Sandipv2)**.
Special thanks to contributors and testers.
