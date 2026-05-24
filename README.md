# 🏕️ Project Camp Backend

A **RESTful API** for collaborative project management — built with **Node.js**, **Express.js**, **MongoDB**, **JWT**, and **Multer**.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Permission Matrix](#permission-matrix)
- [Project Structure](#project-structure)
- [License](#license)

---

## Overview

**Project Camp Backend** is a production-ready REST API that supports team-based project management. It enables teams to organize projects, manage tasks with subtasks, and enforce role-based access control across all operations.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js + Express.js | Server & routing |
| MongoDB + Mongoose | Database & ODM |
| JWT | Authentication & token management |
| Multer | File upload handling |
| Nodemailer | Email verification & password reset |
| bcrypt | Password hashing |

---

## Features

- 🔐 **JWT Authentication** — Access & refresh token flow with email verification
- 👥 **Role-Based Access Control** — Three-tier system: Admin, Project Admin, Member
- 📁 **Project Management** — Full CRUD for projects with team member management
- ✅ **Task & Subtask System** — Hierarchical tasks with status tracking and file attachments
- 📧 **Email Notifications** — Verification emails and password reset flow
- ⚡ **Health Check Endpoint** — For deployment and uptime monitoring

---

## Getting Started

### Prerequisites

- Node.js >= 18.x
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/ArijeetSharma/project-camp-backend.git
cd project-camp-backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in your values in .env

# Start the development server
npm run dev
```

---

## Environment Variables

Create a `.env` file in the root of the project with the following:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=7d

SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_email_password

BASE_URL=http://localhost:8000
```

---

## API Reference

### Base URL
```
/api/v1
```

---

### 🔑 Auth Routes — `/api/v1/auth`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/register` | Register a new user | ❌ |
| POST | `/login` | Login and get tokens | ❌ |
| POST | `/logout` | Logout current user | ✅ |
| GET | `/current-user` | Get logged-in user info | ✅ |
| POST | `/change-password` | Change user password | ✅ |
| POST | `/refresh-token` | Refresh access token | ❌ |
| GET | `/verify-email/:token` | Verify email address | ❌ |
| POST | `/forgot-password` | Request password reset email | ❌ |
| POST | `/reset-password/:token` | Reset forgotten password | ❌ |
| POST | `/resend-email-verification` | Resend verification email | ✅ |

---

### 📂 Project Routes — `/api/v1/projects`

| Method | Endpoint | Description | Role |
|---|---|---|---|
| GET | `/` | List all user projects | Member+ |
| POST | `/` | Create a new project | Admin |
| GET | `/:projectId` | Get project details | Member+ |
| PUT | `/:projectId` | Update project | Admin |
| DELETE | `/:projectId` | Delete project | Admin |
| GET | `/:projectId/members` | List project members | Member+ |
| POST | `/:projectId/members` | Add a member to project | Admin |
| PUT | `/:projectId/members/:memberId` | Update member role | Admin |
| DELETE | `/:projectId/members/:memberId` | Remove a member | Admin |

---

### ✅ Task Routes — `/api/v1/tasks`

| Method | Endpoint | Description | Role |
|---|---|---|---|
| GET | `/:projectId` | List all project tasks | Member+ |
| POST | `/:projectId` | Create a task | Admin / Project Admin |
| GET | `/:projectId/t/:taskId` | Get task details | Member+ |
| PUT | `/:projectId/t/:taskId` | Update a task | Admin / Project Admin |
| DELETE | `/:projectId/t/:taskId` | Delete a task | Admin / Project Admin |
| POST | `/:projectId/t/:taskId/subtasks` | Create a subtask | Admin / Project Admin |
| PUT | `/:projectId/st/:subtaskId` | Update a subtask | Member+ |
| DELETE | `/:projectId/st/:subtaskId` | Delete a subtask | Admin / Project Admin |

---

### ❤️ Health Check — `/api/v1/healthcheck`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns API health status |

---

## Permission Matrix

| Feature | Admin | Project Admin | Member |
|---|:---:|:---:|:---:|
| Create Project | ✅ | ❌ | ❌ |
| Update / Delete Project | ✅ | ❌ | ❌ |
| Manage Project Members | ✅ | ❌ | ❌ |
| Create / Update / Delete Tasks | ✅ | ✅ | ❌ |
| View Tasks | ✅ | ✅ | ✅ |
| Create / Delete Subtasks | ✅ | ✅ | ❌ |
| Update Subtask Status | ✅ | ✅ | ✅ |

---

## Data Models

### Task Status
| Value | Meaning |
|---|---|
| `todo` | Not started |
| `in_progress` | Currently in progress |
| `done` | Completed |

### User Roles
| Value | Meaning |
|---|---|
| `admin` | Full access |
| `project_admin` | Manage tasks within a project |
| `member` | View and update assigned items |

---

## File Attachments

Tasks support multiple file attachments. Uploaded files are:
- Stored in the `public/images/` directory
- Tracked with metadata: URL, MIME type, and file size
- Handled securely via **Multer** middleware

---

## Project Structure

```
project-camp-backend/
├── src/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── app.js
├── public/
│   └── images/
├── .env.example
├── package.json
└── README.md
```

---

## License

This project is licensed under the [MIT License](LICENSE).

---

> Built with ❤️ by [Arijeet](https://github.com/ArijeetSharma)