# Elite School Management System

A production-ready, full-stack School Management System built with React, Node.js, Express, and MongoDB.

## Features

- **Responsive Frontend**: Modern UI with Tailwind CSS.
- **Admin Dashboard**: Secure management of students, teachers, news, gallery, and admissions.
- **JWT Authentication**: Protected admin routes.
- **RESTful API**: Clean and scalable backend architecture.
- **Image Uploads**: Integrated Multer for local storage.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios, React Hook Form.
- **Backend**: Node.js, Express, JWT, Bcrypt.js, Multer.
- **Database**: MongoDB (Mongoose).

## Installation & Setup

### 1. Prerequisite
- Node.js installed.
- MongoDB installed and running locally.

### 2. Backend Setup
1. Navigate to `/server`:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in `/server` and add:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/school_management
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to `/client`:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Admin Access
To access the Admin Panel:
1. Go to `/admin/login`.
2. Use the credentials configured or create a seed script to add an initial admin user to your MongoDB `admins` collection.

---
Built with ❤️ for Educational Excellence.
